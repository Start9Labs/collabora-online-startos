import { LangDict } from './default'

export default {
  es_ES: {
    0: 'Editor',
    1: 'Listo para editar documentos',
    2: 'No está listo para editar documentos',
    3: 'Rendimiento',
    4: 'Elige cuánta memoria mantiene Collabora en reserva',
    5: 'Procesos de documentos preiniciados',
    6: 'Collabora mantiene procesos de documentos iniciados de antemano, para que el siguiente documento se abra al instante. Cada uno ocupa memoria mientras espera. En un servidor pequeño que usan pocas personas, 1 suele bastar; el primer documento tras un rato sin uso puede tardar un poco más en abrirse.',
    7: 'Valor predeterminado de Collabora',
  },
  de_DE: {
    0: 'Editor',
    1: 'Bereit zum Bearbeiten von Dokumenten',
    2: 'Nicht bereit zum Bearbeiten von Dokumenten',
    3: 'Leistung',
    4: 'Festlegen, wie viel Arbeitsspeicher Collabora in Reserve hält',
    5: 'Vorgestartete Dokumentprozesse',
    6: 'Collabora hält Dokumentprozesse im Voraus gestartet, damit sich das nächste Dokument sofort öffnet. Jeder belegt Arbeitsspeicher, während er wartet. Auf einem kleinen Server, den wenige Personen nutzen, reicht meist 1; das erste Dokument nach einer ruhigen Phase öffnet sich dann etwas langsamer.',
    7: 'Standard von Collabora',
  },
  pl_PL: {
    0: 'Edytor',
    1: 'Gotowy do edycji dokumentów',
    2: 'Nie jest gotowy do edycji dokumentów',
    3: 'Wydajność',
    4: 'Określ, ile pamięci Collabora trzyma w rezerwie',
    5: 'Wstępnie uruchomione procesy dokumentów',
    6: 'Collabora utrzymuje procesy dokumentów uruchomione z wyprzedzeniem, aby następny dokument otwierał się od razu. Każdy z nich zajmuje pamięć podczas oczekiwania. Na małym serwerze używanym przez kilka osób zwykle wystarcza 1; pierwszy dokument po okresie bezczynności może wtedy otwierać się nieco wolniej.',
    7: 'Domyślne ustawienie Collabora',
  },
  fr_FR: {
    0: 'Éditeur',
    1: 'Prêt à modifier des documents',
    2: 'Pas prêt à modifier des documents',
    3: 'Performances',
    4: 'Choisir la quantité de mémoire que Collabora garde en réserve',
    5: 'Processus de documents prédémarrés',
    6: 'Collabora garde des processus de documents démarrés à l’avance, pour que le document suivant s’ouvre immédiatement. Chacun occupe de la mémoire pendant qu’il attend. Sur un petit serveur utilisé par quelques personnes, 1 suffit généralement ; le premier document après une période calme peut alors s’ouvrir un peu plus lentement.',
    7: 'Valeur par défaut de Collabora',
  },
} satisfies Record<string, LangDict>
