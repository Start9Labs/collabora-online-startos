import {
  defaultPrespawnWorkers,
  prespawnWorkerChoices,
  storeJson,
} from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

export const inputSpec = InputSpec.of({
  prespawnWorkers: Value.select({
    name: i18n('Pre-started document workers'),
    description: i18n(
      'Collabora keeps document workers started in advance, so the next document opens at once. Each one holds memory while it waits. On a small server used by a few people, 1 is usually enough; the first document after a quiet period may then open a little slower.',
    ),
    footnote: i18n(
      'If Collabora is running, changing this setting restarts it and interrupts active editing.',
    ),
    default: defaultPrespawnWorkers,
    values: {
      ...prespawnWorkerChoices,
      [defaultPrespawnWorkers]: i18n('Collabora default'),
    },
  }),
})

export const performance = sdk.Action.withInput(
  // id
  'performance',

  // metadata
  {
    name: i18n('Performance'),
    description: i18n('Choose how much memory Collabora keeps in reserve'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  // form input specification
  inputSpec,

  // pre-fill the form with the current choice
  async ({ effects }) =>
    storeJson.read((s) => ({ prespawnWorkers: s.prespawnWorkers })).once(),

  // save
  async ({ effects, input }) => storeJson.merge(effects, input),
)
