'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Locale = 'en' | 'pt-BR'

const messages = {
  en: {
    modernEngine: 'Modern API-first reporting engine',
    heroLine1: 'Build beautiful reports,',
    heroLine2: 'visually.',
    heroDescription:
      'Design, preview, and export pixel-perfect reports with a visual designer and flexible data bindings.',
    createReport: 'Create New Report',
    wizardHint: '3-step wizard · no sign-up required',
    quickLinks: 'Quick links',
    designer: 'Designer',
    blankCanvas: 'Blank canvas',
    invoiceDesigner: 'Invoice Designer',
    invoiceTemplate: 'invoice-v1 template',
    invoiceViewer: 'Invoice Viewer',
    apiEndpoints: 'API Endpoints',
    renderDesc: 'Render report to HTML or PDF',
    validateDesc: 'Validate report schema',
    previewDesc: 'Preview first page',
    templateDesc: 'Load template + sample data',
    footer: 'built with Next.js & Tailwind CSS',
    newReport: 'New Report',
    chooseTemplate: 'Choose Template',
    connectData: 'Connect Data',
    ready: 'Ready',
    chooseTitle: 'Choose a Template',
    chooseHelp: 'Pick the template that best fits your report.',
    invoice: 'Invoice',
    invoiceDescription: 'Professional invoice template with header, line items, and totals',
    simpleList: 'Simple List',
    simpleListDescription: 'Clean tabular list report for data display',
    blankReport: 'Blank Report',
    blankDescription: 'Start from scratch with empty bands',
    next: 'Next →',
    back: '← Back',
    connectHelp: 'Choose how to supply data for',
    useSample: 'Use sample data',
    sampleHelp: "Loads the template's built-in sample dataset — perfect for a quick preview.",
    pasteJson: 'Paste custom JSON',
    customHelp: 'Supply your own JSON data object to use with the report.',
    invalidJson: 'Invalid JSON — please check your input.',
    allSet: "You're all set!",
    review: 'Review your choices and open the report.',
    template: 'Template',
    dataSource: 'Data source',
    sampleData: 'Template sample data',
    customData: 'Custom JSON data',
    preview: 'Preview',
    openDesigner: 'Open Designer',
    editCustomize: 'Edit & customize',
    openViewer: 'Open Viewer',
    previewOutput: 'Preview output',
    changeLater: 'You can change the template or data later in the designer.',
    loadDesignerError: 'Failed to load report from designer preview.',
    templateNotFound: 'Template not found',
    noSource: 'No report source specified. Use ?template=invoice-v1 or ?source=designer.',
    error: 'Error',
    loadingReport: 'Loading report...',
    language: 'Language',
  },
  'pt-BR': {
    modernEngine: 'Mecanismo moderno de relatórios com API em primeiro lugar',
    heroLine1: 'Crie relatórios incríveis,',
    heroLine2: 'visualmente.',
    heroDescription:
      'Crie, visualize e exporte relatórios com precisão de pixels usando um editor visual e vínculos de dados flexíveis.',
    createReport: 'Criar novo relatório',
    wizardHint: 'Assistente em 3 etapas · sem cadastro',
    quickLinks: 'Links rápidos',
    designer: 'Editor',
    blankCanvas: 'Tela em branco',
    invoiceDesigner: 'Editor de fatura',
    invoiceTemplate: 'modelo invoice-v1',
    invoiceViewer: 'Visualizador de fatura',
    apiEndpoints: 'Endpoints da API',
    renderDesc: 'Renderizar relatório em HTML ou PDF',
    validateDesc: 'Validar esquema do relatório',
    previewDesc: 'Visualizar a primeira página',
    templateDesc: 'Carregar modelo e dados de exemplo',
    footer: 'criado com Next.js e Tailwind CSS',
    newReport: 'Novo relatório',
    chooseTemplate: 'Escolher modelo',
    connectData: 'Conectar dados',
    ready: 'Pronto',
    chooseTitle: 'Escolha um modelo',
    chooseHelp: 'Escolha o modelo que melhor se adapta ao seu relatório.',
    invoice: 'Fatura',
    invoiceDescription: 'Modelo profissional de fatura com cabeçalho, itens e totais',
    simpleList: 'Lista simples',
    simpleListDescription: 'Relatório em tabela para exibição de dados',
    blankReport: 'Relatório em branco',
    blankDescription: 'Comece do zero com seções vazias',
    next: 'Avançar →',
    back: '← Voltar',
    connectHelp: 'Escolha como fornecer dados para',
    useSample: 'Usar dados de exemplo',
    sampleHelp:
      'Carrega os dados de exemplo incluídos no modelo — ideal para uma visualização rápida.',
    pasteJson: 'Colar JSON personalizado',
    customHelp: 'Forneça seu próprio objeto JSON para usar no relatório.',
    invalidJson: 'JSON inválido — verifique os dados informados.',
    allSet: 'Tudo pronto!',
    review: 'Revise suas escolhas e abra o relatório.',
    template: 'Modelo',
    dataSource: 'Fonte de dados',
    sampleData: 'Dados de exemplo do modelo',
    customData: 'Dados JSON personalizados',
    preview: 'Prévia',
    openDesigner: 'Abrir editor',
    editCustomize: 'Editar e personalizar',
    openViewer: 'Abrir visualizador',
    previewOutput: 'Visualizar resultado',
    changeLater: 'Você pode alterar o modelo ou os dados depois no editor.',
    loadDesignerError: 'Não foi possível carregar a visualização do editor.',
    templateNotFound: 'Modelo não encontrado',
    noSource:
      'Nenhuma origem de relatório foi informada. Use ?template=invoice-v1 ou ?source=designer.',
    error: 'Erro',
    loadingReport: 'Carregando relatório...',
    language: 'Idioma',
  },
} as const

export type MessageKey = keyof (typeof messages)['en']
interface I18nValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: MessageKey) => string
}
const I18nContext = createContext<I18nValue>({
  locale: 'en',
  setLocale: () => undefined,
  t: (key) => messages.en[key],
})

function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null
  return value.toLowerCase().startsWith('pt')
    ? 'pt-BR'
    : value.toLowerCase().startsWith('en')
      ? 'en'
      : null
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const queryLocale = normalizeLocale(new URLSearchParams(window.location.search).get('lang'))
    const storedLocale = normalizeLocale(localStorage.getItem('nextreport-locale'))
    const browserLocale = normalizeLocale(navigator.language)
    const initialLocale = queryLocale ?? storedLocale ?? browserLocale ?? 'en'
    setLocaleState(initialLocale)
    localStorage.setItem('nextreport-locale', initialLocale)
  }, [])

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale)
    localStorage.setItem('nextreport-locale', nextLocale)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', nextLocale)
    window.history.replaceState(null, '', url)
  }

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  const value = useMemo<I18nValue>(
    () => ({ locale, setLocale, t: (key) => messages[locale][key] }),
    [locale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n()
  return (
    <label className="fixed right-3 bottom-3 z-[100] flex items-center gap-2 rounded-lg border border-gray-200 bg-white/95 px-3 py-2 text-xs text-gray-600 shadow-md backdrop-blur-sm">
      <span>{t('language')}</span>
      <select
        aria-label={t('language')}
        value={locale}
        onChange={(event) => setLocale(event.target.value as Locale)}
        className="bg-transparent font-semibold text-gray-800 outline-none"
      >
        <option value="en">English</option>
        <option value="pt-BR">Português (Brasil)</option>
      </select>
    </label>
  )
}
