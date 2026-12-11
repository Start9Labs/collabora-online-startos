import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '26.4.6.2.1:1',
  releaseNotes: {
    en_US:
      'Collabora Online stops without waiting for the Editor health check to finish.',
    es_ES:
      'Collabora Online se detiene sin esperar a que termine la comprobación de estado del editor.',
    de_DE:
      'Collabora Online wird beendet, ohne auf den Abschluss der Statusprüfung des Editors zu warten.',
    pl_PL:
      'Collabora Online zatrzymuje się bez czekania na zakończenie sprawdzania stanu edytora.',
    fr_FR:
      'Collabora Online s’arrête sans attendre la fin de la vérification de l’état de l’éditeur.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
