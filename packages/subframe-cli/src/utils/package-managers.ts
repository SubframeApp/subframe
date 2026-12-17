import { readFile } from "node:fs/promises"
import nodeFetch from "node-fetch"
import { detect, getUserAgent } from "package-manager-detector"
import { maxSatisfying } from "semver"
import { agent } from "../api-endpoints"
import { NPM_REGISTRY_URL } from "../common"
import { HttpResponseError } from "../errors"

export type PackageManager = "yarn" | "pnpm" | "npm" | "bun"

export async function getInstalledPackageVersion(packageName: string, cwd: string): Promise<string | null> {
  try {
    const packageJSON: {
      dependencies?: Record<string, string>
      devDependencies?: Record<string, string>
    } = JSON.parse(await readFile(`${cwd}/package.json`, "utf-8"))

    if (packageJSON.dependencies?.[packageName]) {
      return packageJSON.dependencies[packageName]
    }

    if (packageJSON.devDependencies?.[packageName]) {
      return packageJSON.devDependencies[packageName]
    }

    return null
  } catch (e) {
    return null
  }
}

export async function getPackageManager(cwd: string): Promise<PackageManager> {
  // Project files win; the invoking package manager (npx, bunx, pnpm dlx) only matters when the project gives no signal.
  const detected = await detect({ cwd })
  const detectedAgent = detected?.agent ?? getUserAgent()

  switch (detectedAgent) {
    case "yarn":
    case "yarn@berry":
      return "yarn"
    case "pnpm":
    case "pnpm@6":
      return "pnpm"
    case "bun":
      return "bun"
    case "npm":
    // We have no add command for these, so fall back to npm.
    case "pnpm-rush":
    case "deno":
    case "nub":
    case "aube":
    case "upm":
    case null:
      return "npm"
  }
}

export async function getHighestPackageVersionInRange(packageName: string, range: string): Promise<string> {
  // Not built-in fetch: it ignores HTTP(S)_PROXY, which users behind a proxy rely on.
  // The abbreviated packument lists every published version, which `npm view pkg@range` would also have to read.
  const response = await nodeFetch(`${NPM_REGISTRY_URL}/${packageName}`, {
    agent,
    headers: { Accept: "application/vnd.npm.install-v1+json" },
  })
  if (!response.ok) {
    throw new HttpResponseError(`npm registry returned ${response.status} for ${packageName}`, response.status)
  }
  const { versions } = (await response.json()) as { versions: Record<string, unknown> }
  const version = maxSatisfying(Object.keys(versions), range)
  if (version === null) {
    throw new Error(`No published version of ${packageName} satisfies ${range}`)
  }
  return version
}

export function makePackageSpecifier(packageName: string, packageVersion: string) {
  return `${packageName}@${packageVersion}`
}

export function getInstallPackagesCommand(packageManager: PackageManager, packageSpecifiers: string[]): string[] {
  switch (packageManager) {
    case "yarn":
      return ["yarn", "add", ...packageSpecifiers]
    case "bun":
      return ["bun", "add", ...packageSpecifiers]
    case "pnpm":
      // Without this pnpm 9 refuses to add at a workspace root (ERR_PNPM_ADDING_TO_ROOT); it doesn't change where the package goes.
      return ["pnpm", "add", "--ignore-workspace-root-check", ...packageSpecifiers]
    case "npm":
    default:
      return ["npm", "install", ...packageSpecifiers]
  }
}

export function getInstallCommand(packageManager: PackageManager): string[] {
  switch (packageManager) {
    case "yarn":
      return ["yarn"]
    case "bun":
      return ["bun", "install"]
    case "pnpm":
      return ["pnpm", "install"]
    case "npm":
    default:
      return ["npm", "install"]
  }
}

export function getRunDevCommand(packageManager: PackageManager): string[] {
  switch (packageManager) {
    case "yarn":
      return ["yarn", "dev"]
    case "bun":
      return ["bun", "dev"]
    case "pnpm":
      return ["pnpm", "dev"]
    case "npm":
    default:
      return ["npm", "run", "dev"]
  }
}
