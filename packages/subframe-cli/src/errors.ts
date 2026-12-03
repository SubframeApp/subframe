/** An expected failure: its message is for the user and the CLI never reports it. */
export class UserError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "UserError"
  }
}

export class HttpResponseError extends UserError {
  constructor(message: string, readonly status: number) {
    super(message)
    this.name = "HttpResponseError"
  }
}

export type CaptureFailureReason =
  | "invalid-url"
  | "chrome-launch"
  | "no-display"
  | "navigation"
  | "steps"
  | "capture-script"
  | "too-large"
  | "attach"
  | "invalid-options"
  | "page-closed"

/** A capture that failed for a known reason; the reason is the only part analytics sees. */
export class CaptureError extends UserError {
  constructor(message: string, readonly reason: CaptureFailureReason) {
    super(message)
    this.name = "CaptureError"
  }
}

function permissionFixHint(platform: NodeJS.Platform, code: "EPERM" | "EACCES"): string {
  // macOS privacy blocks surface as EPERM; EACCES is ordinary file permissions.
  if (platform === "darwin" && code === "EPERM") {
    return "Give your terminal app access in System Settings > Privacy & Security > Files and Folders (or Full Disk Access), or run the command from a folder you own."
  }
  return "Check that you have permission to read and write there, or run the command from a folder you own."
}

/** A file the OS refuses to let the CLI touch is the user's setup, not a CLI bug. */
export function toUserErrorIfPermissionDenied(err: unknown, platform: NodeJS.Platform): unknown {
  if (!(err instanceof Error)) {
    return err
  }
  const { code, path, dest } = err as NodeJS.ErrnoException & { dest?: string }
  if (code !== "EPERM" && code !== "EACCES") {
    return err
  }
  const subject = [path, dest].filter((p) => p !== undefined).join(" -> ") || "a file"
  return new UserError(`Permission denied (${code}) for ${subject}. ${permissionFixHint(platform, code)}`)
}

/** A package manager that isn't installed is the user's environment, not a CLI bug. */
export function toUserErrorIfCommandNotFound(err: unknown, command: string): unknown {
  if (!(err instanceof Error)) {
    return err
  }
  // execa rethrows the spawn failure itself, so code and syscall survive.
  const { code, syscall } = err as NodeJS.ErrnoException
  if (code !== "ENOENT" || syscall !== `spawn ${command}`) {
    return err
  }
  return new UserError(
    `Could not run "${command}" because it isn't installed or isn't on your PATH. Install ${command}, then try again.`,
  )
}
