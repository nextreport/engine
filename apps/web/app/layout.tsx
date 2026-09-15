import './globals.css'
import { I18nProvider, LanguageSwitcher } from './i18n'

export const metadata = { title: 'NextReport Engine', description: 'Modern reporting engine' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <I18nProvider>
          {children}
          <LanguageSwitcher />
        </I18nProvider>
      </body>
    </html>
  )
}
