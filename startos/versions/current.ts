import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '26.4.7.1.1:0',
  releaseNotes: {
    en_US:
      'Updated Collabora Online to 26.04.7.1.1. Spreadsheets render faster, presentations play slide transition sounds, a short tour opens the first time you open each kind of document, and edits made while a save is in progress are no longer left unsaved. Upstream changes: https://github.com/CollaboraOnline/online.mirror/compare/cp-26.04.6-2...cp-26.04.7-1',
    es_ES:
      'Collabora Online se ha actualizado a la versión 26.04.7.1.1. Las hojas de cálculo se muestran más rápido, las presentaciones reproducen los sonidos de transición de diapositivas, se abre un breve recorrido la primera vez que abres cada tipo de documento y los cambios hechos mientras se guarda ya no quedan sin guardar. Cambios del proyecto original: https://github.com/CollaboraOnline/online.mirror/compare/cp-26.04.6-2...cp-26.04.7-1',
    de_DE:
      'Collabora Online wurde auf Version 26.04.7.1.1 aktualisiert. Tabellen werden schneller dargestellt, Präsentationen spielen Folienübergangsklänge ab, beim ersten Öffnen jeder Dokumentart erscheint eine kurze Einführung, und Änderungen während eines laufenden Speichervorgangs bleiben nicht mehr ungespeichert. Änderungen im Ursprungsprojekt: https://github.com/CollaboraOnline/online.mirror/compare/cp-26.04.6-2...cp-26.04.7-1',
    pl_PL:
      'Zaktualizowano Collabora Online do wersji 26.04.7.1.1. Arkusze kalkulacyjne wyświetlają się szybciej, prezentacje odtwarzają dźwięki przejść slajdów, przy pierwszym otwarciu każdego rodzaju dokumentu pojawia się krótki przewodnik, a zmiany wprowadzone podczas zapisywania nie pozostają już niezapisane. Zmiany w projekcie źródłowym: https://github.com/CollaboraOnline/online.mirror/compare/cp-26.04.6-2...cp-26.04.7-1',
    fr_FR:
      'Collabora Online a été mis à jour vers la version 26.04.7.1.1. Les classeurs s’affichent plus vite, les présentations jouent les sons de transition des diapositives, une courte visite guidée s’ouvre la première fois que vous ouvrez chaque type de document, et les modifications faites pendant un enregistrement ne restent plus non enregistrées. Modifications du projet amont : https://github.com/CollaboraOnline/online.mirror/compare/cp-26.04.6-2...cp-26.04.7-1',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
