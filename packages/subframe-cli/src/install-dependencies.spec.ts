import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { UserError } from "./errors"
import { installDependencies } from "./install-dependencies"

vi.mock("./utils/package-managers", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./utils/package-managers")>()),
  getLatestPackageVersion: () => Promise.resolve("1.0.0"),
}))

describe("installDependencies", () => {
  let projectDir: string
  let emptyBinDir: string

  beforeEach(async () => {
    projectDir = await mkdtemp(join(tmpdir(), "subframe-install-project-"))
    emptyBinDir = await mkdtemp(join(tmpdir(), "subframe-install-bin-"))
    await writeFile(join(projectDir, "package.json"), "{}")
    await writeFile(join(projectDir, "pnpm-lock.yaml"), "lockfileVersion: '9.0'\n")
    vi.stubEnv("PATH", emptyBinDir)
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
})
