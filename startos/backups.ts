import { sdk } from './sdk'

// Documents live in Nextcloud.
export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.ofVolumes('main', 'startos'),
)
