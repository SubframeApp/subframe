import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { UserError } from "./errors"
import { installDependencies } from "./install-dependencies"

const registry = vi.hoisted(() => ({ versions: [] as string[] }))
const commands = vi.hoisted(() => ({ run: [] as string[][], stub: false }))

vi.mock("node-fetch", () => ({
  default: () =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ versions: Object.fromEntries(registry.versions.map((v) => [v, {}])) }),
    }),
}))

// Real execa unless a test opts in, so the missing-package-manager test still hits a real spawn failure.
vi.mock("execa", async (importOriginal) => {
  const actual = await importOriginal<typeof import("execa")>()
  return {
    ...actual,
    execa: (...args: Parameters<typeof actual.execa>) => {
      if (!commands.stub) {
        return actual.execa(...args)
      }
      commands.run.push([args[0] as string, ...(args[1] as string[])])
      return Promise.resolve({ pipeStderr: undefined })
    },
  }
})

describe("installDependencies", () => {
  let projectDir: string
  let emptyBinDir: string

  beforeEach(async () => {
    projectDir = await mkdtemp(join(tmpdir(), "subframe-install-project-"))
    emptyBinDir = await mkdtemp(join(tmpdir(), "subframe-install-bin-"))
    await writeFile(join(projectDir, "package.json"), "{}")
    await writeFile(join(projectDir, "pnpm-lock.yaml"), "lockfileVersion: '9.0'\n")
    vi.stubEnv("PATH", emptyBinDir)
    registry.versions = ["1.0.0", "1.2.0", "1.10.0", "2.0.0", "2.1.0-beta.1"]
    commands.run = []
    commands.stub = false
  })

  afterEach(async () => {
    vi.unstubAllEnvs()
    await rm(projectDir, { recursive: true, force: true })
    await rm(emptyBinDir, { recursive: true, force: true })
  })

  it("tells the user which package manager to install when the detected one is not on PATH", async () => {
    const err = await installDependencies({ cwd: projectDir, didCreateNewProject: false }, { install: true }).catch(
      (e) => e,
    )

    expect(err).toBeInstanceOf(UserError)
    expect(err.message).toBe(
      "Could not run \"pnpm\" because it isn't installed or isn't on your PATH. Install pnpm, then try again.",
    )
  })

  describe("@subframe/core version range", () => {
    async function runWithInstalled(installed: string | null) {
      commands.stub = true
      const dependencies = installed === null ? {} : { dependencies: { "@subframe/core": installed } }
      await writeFile(join(projectDir, "package.json"), JSON.stringify(dependencies))
      const result = await installDependencies({ cwd: projectDir, didCreateNewProject: false }, { install: true })
      return { didInstall: result.didInstall, commands: commands.run }
    }

    it("installs the highest 1.x when nothing is installed, even though 2.x is published", async () => {
      expect(await runWithInstalled(null)).toEqual({
        didInstall: true,
        commands: [["pnpm", "add", "--ignore-workspace-root-check", "@subframe/core@1.10.0"]],
      })
    })

    it("upgrades an older 1.x to the highest 1.x", async () => {
      expect(await runWithInstalled("^1.0.0")).toEqual({
        didInstall: true,
        commands: [["pnpm", "add", "--ignore-workspace-root-check", "@subframe/core@1.10.0"]],
      })
    })

    it("does not downgrade a 1.x newer than the registry's highest", async () => {
      expect(await runWithInstalled("^1.11.0")).toEqual({ didInstall: false, commands: [] })
    })

    it("leaves a customer on 2.x alone", async () => {
      expect(await runWithInstalled("^2.0.0")).toEqual({ didInstall: false, commands: [] })
    })

    it("still picks a 1.x when the registry's latest is 2.x", async () => {
      registry.versions = ["1.3.0", "1.4.0", "2.0.0", "3.0.0"]
      expect(await runWithInstalled(null)).toEqual({
        didInstall: true,
        commands: [["pnpm", "add", "--ignore-workspace-root-check", "@subframe/core@1.4.0"]],
      })
    })
  })
})
