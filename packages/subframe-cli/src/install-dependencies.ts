import { execa } from "execa"
import { oraPromise } from "ora"
import { coerce, lt, satisfies } from "semver"
import { AUTOINSTALLED_DEPENDENCIES, COMMAND_INSTALL_KEY, COMMAND_NO_INSTALL_KEY } from "./constants"
import { toUserErrorIfCommandNotFound } from "./errors"
import { ask } from "./interactive"
import {
  getHighestPackageVersionInRange,
  getInstallCommand,
  getInstalledPackageVersion,
  getInstallPackagesCommand,
  getPackageManager,
  makePackageSpecifier,
} from "./utils/package-managers"

/**
 * Installs the dependencies that are required for Subframe to work
 *
 * - checks if the dependencies are already installed and up-to-date
 * - if not, asks the user if they want to install/update them
 * - if yes, installs/updates them
 * - if no, does nothing
 */
export async function installDependencies(
  { cwd, didCreateNewProject }: { cwd: string; didCreateNewProject: boolean },
  opts: { install?: boolean },
): Promise<{ didInstall: boolean }> {
  const toInstall = new Map<string, string>()

  for (const [packageName, range] of Object.entries(AUTOINSTALLED_DEPENDENCIES)) {
    const installedVersion = coerce(await getInstalledPackageVersion(packageName, cwd))
    const targetVersion = await getHighestPackageVersionInRange(packageName, range)

    if (!installedVersion) {
      toInstall.set(packageName, targetVersion)
      continue
    }

    // A customer on a version outside the range chose it, so neither upgrade nor downgrade them.
    if (satisfies(installedVersion, range) && lt(installedVersion, targetVersion)) {
      toInstall.set(packageName, targetVersion)
    }
  }

  if (toInstall.size === 0 && !didCreateNewProject) {
    return { didInstall: false }
  }

  const packageSpecifiers = Array.from(toInstall.entries()).map(([packageName, packageVersion]) =>
    makePackageSpecifier(packageName, packageVersion),
  )

  const shouldInstall = await ask<boolean>(
    {
      type: "confirm",
      name: "install",
      initial: true,
      message: "Would you like to install dependencies?",
    },
    { override: opts.install, requiredHint: `Pass ${COMMAND_INSTALL_KEY} or ${COMMAND_NO_INSTALL_KEY}.` },
  )

  if (!shouldInstall) {
    return { didInstall: false }
  }

  const packageManager = await getPackageManager(cwd)

  return oraPromise(
    async () => {
      try {
        // Install the explicitly required dependencies like @subframe/core
        const installPackagesCommand = getInstallPackagesCommand(packageManager, packageSpecifiers)
        await execa(installPackagesCommand[0], installPackagesCommand.slice(1), {
          cwd,
        }).pipeStderr?.(process.stderr)

        // When creating a new project, we also need to install all of the dependencies in the package.json
        if (didCreateNewProject) {
          const installCommand = getInstallCommand(packageManager)
          await execa(installCommand[0], installCommand.slice(1), { cwd }).pipeStderr?.(process.stderr)
        }

        return { didInstall: true }
      } catch (err) {
        throw toUserErrorIfCommandNotFound(err, packageManager)
      }
    },
    {
      text: `Installing dependencies with ${packageManager}`,
      failText: "Failed to install dependencies",
    },
  )
}
