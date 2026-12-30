import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

export const defaultPrespawnWorkers = 'default'

export const prespawnWorkerChoices = {
  [defaultPrespawnWorkers]: defaultPrespawnWorkers,
  '1': '1',
  '2': '2',
  '3': '3',
} as const

const shape = z.looseObject({
  prespawnWorkers: z.enum(prespawnWorkerChoices).catch(defaultPrespawnWorkers),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: 'store.json' },
  shape,
)
