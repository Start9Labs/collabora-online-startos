import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// Settings the user chooses in the Performance action. Collabora itself keeps
// none of them, so they live here and are passed to coolwsd at daemon start.
const shape = z.looseObject({
  // 'default' passes nothing and keeps upstream's own number of spare kits.
  prespawnWorkers: z.enum(['default', '1', '2', '3']).catch('default'),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: './store.json' },
  shape,
)
