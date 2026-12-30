export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  Editor: 0,
  'Ready to edit documents': 1,
  'Not ready to edit documents': 2,

  // actions/performance.ts
  Performance: 3,
  'Choose how much memory Collabora keeps in reserve': 4,
  'Pre-started document workers': 5,
  'Collabora keeps document workers started in advance, so the next document opens at once. Each one holds memory while it waits. On a small server used by a few people, 1 is usually enough; the first document after a quiet period may then open a little slower.': 6,
  'Collabora default': 7,
  'If Collabora is running, changing this setting restarts it and interrupts active editing.': 8,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
