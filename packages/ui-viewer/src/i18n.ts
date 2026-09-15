export type ViewerLocale = 'en' | 'pt-BR'

export const viewerMessages = {
  en: {
    prev: 'Prev',
    next: 'Next',
    page: 'Page',
    of: 'of',
    print: 'Print',
    exportPdf: 'Export PDF',
    renderError: 'Render error',
    exportError: 'PDF export failed',
  },
  'pt-BR': {
    prev: 'Anterior',
    next: 'Próxima',
    page: 'Página',
    of: 'de',
    print: 'Imprimir',
    exportPdf: 'Exportar PDF',
    renderError: 'Erro de renderização',
    exportError: 'Falha ao exportar PDF',
  },
} as const
