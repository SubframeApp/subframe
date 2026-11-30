import { Command } from "@commander-js/extra-typings"
import { join } from "node:path"
import { resolveAccessToken } from "./access-token"
import { TruncatedProjectId } from "./api-types"
import { cwd } from "./common"
import { localSyncSettings } from "./common"
import {
  COMMAND_ALL_KEY,
  COMMAND_ALL_KEY_SHORT,
  COMMAND_AUTH_TOKEN_KEY,
  COMMAND_AUTH_TOKEN_KEY_SHORT,
  COMMAND_INSTALL_KEY,
  COMMAND_INSTALL_KEY_SHORT,
  COMMAND_NO_INSTALL_KEY,
  COMMAND_PROJECT_ID_KEY,
  COMMAND_PROJECT_ID_KEY_SHORT,
  MALFORMED_INIT_MESSAGE,
  SUBFRAME_SYNC_MESSAGE,
  WRONG_PROJECT_MESSAGE,
} from "./constants"
import { UserError } from "./errors"
import { installDependencies } from "./install-dependencies"
import { log } from "./log"
import { runCommand } from "./run-command"
import { syncComponents } from "./sync-components"
import { TS_ALIAS_SUFFIX, updateSyncSettings } from "./sync-settings"

export const syncCommand = new Command()
  .name("sync")
  .description("syncs Subframe components to your local project")
  .argument("[components...]", "the components to sync")
  .option(`${COMMAND_ALL_KEY_SHORT}, ${COMMAND_ALL_KEY}`, "sync all components")
  .option(`${COMMAND_PROJECT_ID_KEY_SHORT}, ${COMMAND_PROJECT_ID_KEY} <projectId>`, "project id to run sync with")
  .option(`${COMMAND_AUTH_TOKEN_KEY_SHORT}, ${COMMAND_AUTH_TOKEN_KEY} <auth-token>`, "auth token to use")
  .option(`${COMMAND_INSTALL_KEY_SHORT}, ${COMMAND_INSTALL_KEY}`, "install dependencies after syncing")
  .option(COMMAND_NO_INSTALL_KEY, "skip installing dependencies after syncing")
  .action(async (components, opts) =>
    runCommand("sync", async () => {
      if (localSyncSettings?.projectId && opts.projectId && localSyncSettings.projectId !== opts.projectId) {
        log.warn("Project id does not match local sync settings")
        throw new UserError(WRONG_PROJECT_MESSAGE)
      }

      if (!localSyncSettings) {
        log.warn("No local sync settings found")
        throw new UserError(MALFORMED_INIT_MESSAGE)
      }

      if (!localSyncSettings.importAlias) {
        log.warn("Local sync settings have no importAlias")
        throw new UserError(MALFORMED_INIT_MESSAGE)
      }

      const tokenWithTeam = await resolveAccessToken({
        authTokenFlag: opts.authToken,
        teamId: localSyncSettings?.teamId,
      })

      const accessToken = tokenWithTeam.token

      // Update sync.json with teamId if it's missing (legacy project migration)
      if (!localSyncSettings.teamId) {
        await updateSyncSettings(cwd, { ...localSyncSettings, teamId: tokenWithTeam.teamId })
      }

      // strip /* which is used for tsconfig.json
      const importAlias = localSyncSettings.importAlias.endsWith(TS_ALIAS_SUFFIX)
        ? localSyncSettings.importAlias.slice(0, -2)
        : localSyncSettings.importAlias

      console.time(SUBFRAME_SYNC_MESSAGE)

      const projectId = (opts.projectId as TruncatedProjectId | undefined) || localSyncSettings.projectId

      const syncDirectory = join(cwd, localSyncSettings.directory)
      await syncComponents({
        components,
        projectId,
        accessToken,
        importAlias,
        syncDirectory,
        cssType: localSyncSettings.cssType ?? "tailwind",
      })

      const { didInstall } = await installDependencies({ cwd, didCreateNewProject: false }, opts)

      console.timeEnd(SUBFRAME_SYNC_MESSAGE)

      return {
        projectId,
        components: components.length ? components : "all",
        directory: localSyncSettings.directory,
        didInstall,
      }
    }),
  )
