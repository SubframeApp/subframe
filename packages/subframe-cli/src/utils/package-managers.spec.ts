import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { getInstallPackagesCommand, getPackageManager } from "./package-managers"

describe("getPackageManager", () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), "subframe-pm-"))
    // vitest itself runs under npm, which sets the user agent; start from none.
    vi.stubEnv("npm_config_user_agent", "")
  })

  afterEach(async () => {
    vi.unstubAllEnvs()
    await rm(root, { recursive: true, force: true })
  })

  it("detects bun from its text lockfile", async () => {
    await writeFile(join(root, "bun.lock"), "")
    expect(await getPackageManager(root)).toBe("bun")
  })

  it("detects a pnpm workspace without a lockfile from a package subfolder", async () => {
    const pkg = join(root, "packages", "web")
    await mkdir(pkg, { recursive: true })
    await writeFile(join(root, "pnpm-workspace.yaml"), "packages:\n  - packages/*\n")
    await writeFile(join(pkg, "package.json"), "{}")
    expect(await getPackageManager(pkg)).toBe("pnpm")
  })

  it("uses the invoking package manager only when the project has no signal", async () => {
    vi.stubEnv("npm_config_user_agent", "bun/1.3.0 npm/? node/v24.0.0 darwin arm64")
    expect(await getPackageManager(root)).toBe("bun")

    await writeFile(join(root, "package-lock.json"), "{}")
    expect(await getPackageManager(root)).toBe("npm")
  })

  it("falls back to npm with no project signal and no user agent", async () => {
    expect(await getPackageManager(root)).toBe("npm")
  })
})

describe("getInstallPackagesCommand", () => {
  it("lets pnpm add at a workspace root", () => {
    expect(getInstallPackagesCommand("pnpm", ["@subframe/core@1.0.0"])).toEqual([
      "pnpm",
      "add",
      "--ignore-workspace-root-check",
      "@subframe/core@1.0.0",
    ])
  })
})
