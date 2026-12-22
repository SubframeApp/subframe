import { existsSync, readFileSync } from "node:fs"
import { isBuiltin } from "node:module"
import { dirname, join, sep } from "node:path"
import { satisfies, validRange } from "semver"
import type { Plugin, UserConfig } from "vite"

interface Manifest {
  name?: string
  version?: string
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
}

function readManifest(file: string): Manifest {
  return JSON.parse(readFileSync(file, "utf8")) as Manifest
}

function packageName(id: string): string {
  const [first, second] = id.split("/")
  return first.startsWith("@") ? `${first}/${second}` : first
}

function manifestDirectoryOf(file: string): string | undefined {
  let directory = dirname(file)
  while (directory !== dirname(directory)) {
    const manifest = join(directory, "package.json")
    if (existsSync(manifest) && readManifest(manifest).name !== undefined) {
      return directory
    }
    directory = dirname(directory)
  }
  return
}

// The version `name` resolves to from the service, which is where an external is found at run time.
function installedVersion(serviceDirectory: string, name: string): string | undefined {
  let directory = serviceDirectory
  while (directory !== dirname(directory)) {
    const manifest = join(directory, "node_modules", name, "package.json")
    if (existsSync(manifest)) {
      return readManifest(manifest).version
    }
    directory = dirname(directory)
  }
  return
}

// Fails the build, with every finding listed, when the image would lack a package the bundle requires, or when code the
// bundle inlines imports an external at a version outside the range its own package declares. Only imports that
// occur count: a package can declare an external at a range its dist never imports.
function verifyInstalledExternals(serviceDirectory: string, service: Manifest): Plugin {
  const dependencies = service.dependencies ?? {}
  const externalImportsByPackage = new Map<string, Set<string>>()
  return {
    name: "verify-installed-externals",
    enforce: "pre",
    resolveId(source, importer) {
      if (importer === undefined || source.startsWith(".") || source.startsWith("\0")) {
        return
      }
      const dependency = packageName(source)
      if (!(dependency in dependencies)) {
        return
      }
      const directory = manifestDirectoryOf(importer.split("?")[0])
      if (directory === undefined) {
        return
      }
      const imported = externalImportsByPackage.get(directory) ?? new Set<string>()
      imported.add(dependency)
      externalImportsByPackage.set(directory, imported)
      return
    },
    generateBundle(_options, bundle) {
      const findings = new Set<string>()
      const inlinedPackages = new Map<string, Manifest>()
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== "chunk") {
          continue
        }
        for (const id of [...chunk.imports, ...chunk.dynamicImports]) {
          if (id in bundle) {
            continue
          }
          if (isBuiltin(id)) {
            continue
          }
          if (!(packageName(id) in dependencies)) {
            findings.add(
              `the bundle requires ${id}, which is not in ${service.name}'s dependencies, so the image lacks it`,
            )
          }
        }
        for (const id of chunk.moduleIds) {
          if (id.startsWith("\0") || !id.startsWith(sep)) {
            continue
          }
          const directory = manifestDirectoryOf(id.split("?")[0])
          if (directory !== undefined && !inlinedPackages.has(directory)) {
            inlinedPackages.set(directory, readManifest(join(directory, "package.json")))
          }
        }
      }
      for (const [directory, manifest] of inlinedPackages) {
        const declared = { ...manifest.dependencies, ...manifest.peerDependencies }
        for (const dependency of externalImportsByPackage.get(directory) ?? []) {
          const range = declared[dependency]
          if (range === undefined || validRange(range) === null) {
            continue
          }
          const version = installedVersion(serviceDirectory, dependency)
          if (version === undefined || !satisfies(version, range, { includePrerelease: true })) {
            findings.add(
              `${manifest.name} (inlined) needs ${dependency} ${range}, but ${service.name} resolves ${
                version ?? "nothing"
              }`,
            )
          }
        }
      }
      if (findings.size > 0) {
        throw new Error(`The installed externals do not match the bundle:\n${[...findings].sort().join("\n")}`)
      }
    },
  }
}

// A service's server as one Node bundle. Dependencies are bundled with the workspaces (TypeScript Node cannot load),
// except the service's own `dependencies`: its image installs exactly those, so a package belongs there only when a
// bundle cannot carry it. Every @opentelemetry package is external, so none is bundled as a second copy beside the
// installed ones. CommonJS output: Sentry's http and fetch integrations hook require(); an ESM bundle would need its
// loader hook (--import @sentry/node/preload) instead.
export function nodeServerConfig(serviceDirectory: string): UserConfig {
  const service = readManifest(join(serviceDirectory, "package.json"))
  return {
    plugins: [verifyInstalledExternals(serviceDirectory, service)],
    ssr: { noExternal: true, external: Object.keys(service.dependencies ?? {}) },
    build: {
      ssr: "main.ts",
      outDir: "dist-server",
      target: "node24",
      sourcemap: true,
      rollupOptions: {
        external: [/^@opentelemetry\//],
        output: { format: "cjs", entryFileNames: "[name].cjs", codeSplitting: false },
      },
    },
  }
}
