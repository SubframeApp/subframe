import { defineConfig } from "vitest/config"
import { assertSpecNaming } from "dev-config/spec-naming"

assertSpecNaming({ root: import.meta.dirname, runnerGlobs: { unit: ["**/*.spec.{ts,tsx}"] } })

export default defineConfig({
  test: {
    clearMocks: true,
  },
})
