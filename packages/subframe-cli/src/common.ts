import { getLocalSyncSettings } from "./sync-settings"

// Whether or not to use the local dev server
// this is only used for internal debugging purposes
// and should not be used by end-users
export const isDev = process.argv.includes("--dev")

// Whether or not to target the beta (staging) environment at beta.subframe.com
// --dev takes precedence if both flags are passed. This is intended for
// internal testing against staging and should not be used by end-users.
export const isBeta = !isDev && process.argv.includes("--beta")

// The base URL of the Subframe backend for the selected environment.
// This is the single source of truth used by all API calls.
// SUBFRAME_BASE_URL overrides everything (used for tests and self-hosted/staging
// backends); otherwise --dev/--beta select the environment.
export const BASE_URL =
  process.env.SUBFRAME_BASE_URL ||
  (isDev ? "http://localhost:6501" : isBeta ? "https://beta.subframe.com" : "https://app.subframe.com")

// The npm registry used for the dependency version lookup. SUBFRAME_NPM_REGISTRY_URL overrides it (used for tests).
export const NPM_REGISTRY_URL = process.env.SUBFRAME_NPM_REGISTRY_URL || "https://registry.npmjs.org"

export const cwd = process.cwd()

export const localSyncSettings = getLocalSyncSettings(cwd)

// https://consoledonottrack.com: any value other than "" or "0" opts out of all telemetry.
export const isTelemetryAllowed = !process.env.DO_NOT_TRACK || process.env.DO_NOT_TRACK === "0"
