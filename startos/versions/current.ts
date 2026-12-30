import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '26.4.7.1.1:1',
  releaseNotes: {
    en_US:
      'New Performance action: choose how many document workers Collabora keeps started in advance. Small servers can choose 1 and give the memory back to other services. Nothing changes until you pick a number.',
    es_ES:
      'Nueva acción Rendimiento: elige cuántos procesos de documentos mantiene Collabora iniciados de antemano. Los servidores pequeños pueden elegir 1 y liberar la memoria para otros servicios. Nada cambia hasta que elijas un número.',
    de_DE:
      'Neue Aktion „Leistung“: Festlegen, wie viele Dokumentprozesse Collabora im Voraus gestartet hält. Kleine Server können 1 wählen und den Arbeitsspeicher anderen Diensten überlassen. Bis eine Zahl gewählt wird, ändert sich nichts.',
    pl_PL:
      'Nowa akcja Wydajność: wybierz, ile procesów dokumentów Collabora utrzymuje uruchomionych z wyprzedzeniem. Małe serwery mogą wybrać 1 i oddać pamięć innym usługom. Nic się nie zmienia, dopóki nie wybierzesz liczby.',
    fr_FR:
      'Nouvelle action Performances : choisissez combien de processus de documents Collabora garde démarrés à l’avance. Les petits serveurs peuvent choisir 1 et rendre la mémoire aux autres services. Rien ne change tant que vous ne choisissez pas de nombre.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
