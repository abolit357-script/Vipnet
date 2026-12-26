import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageContext'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ContentPage } from './pages/ContentPage'
import { ContactsPage } from './pages/ContactsPage'
import { SERVICE_PAGES } from './data/siteData'

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('vipnet-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore storage failures
  }
  return 'light'
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('vipnet-theme', theme)
    } catch {
      // ignore storage failures
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  }

  return (
    <LanguageProvider>
      <BrowserRouter>
        <Layout theme={theme} onToggleTheme={toggleTheme}>
          <Routes>
            <Route path="/" element={<HomePage theme={theme} />} />
            <Route path="/a-propos" element={<AboutPage />} />
            {Object.keys(SERVICE_PAGES).map((path) => (
              <Route key={path} path={path} element={<ContentPage path={path} />} />
            ))}
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  )
}
