import { existsSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { makeProjectDir, PROJECT_SETTINGS, runCli, scaffoldProject, setupMockServer, TOKEN } from "./harness"

setupMockServer()

describe("a reader that closes stdout early", () => {
  it("doesn't fail the command", async () => {
    const dir = makeProjectDir()
    await scaffoldProject(dir, { syncSettings: PROJECT_SETTINGS, dirs: ["src"] })

    // sync prints both before and after its dependency check, so several writes fail.
    const result = await runCli(["sync", "--all", "--no-install"], { cwd: dir, token: TOKEN, closeStdout: true })

    expect(result.stderr).not.toContain("EPIPE")
    expect(result.exitCode).toBe(0)
    // The first write fails before sync writes any file.
    expect(existsSync(join(dir, "src", "Button.tsx"))).toBe(true)
  })
})
