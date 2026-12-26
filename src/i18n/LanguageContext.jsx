import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  ABOUT_DATA,
  CONTACTS_DATA,
  HOME_DATA,
  NAV_MENU,
  SERVICE_PAGES,
  SITE,
} from '../data/siteData'
import {
  ABOUT_DATA_EN,
  CONTACTS_DATA_EN,
  HOME_DATA_EN,
  NAV_MENU_EN,
  SERVICE_PAGES_EN,
  SITE_EN,
  UI_TEXT,
} from '../data/siteDataEn'

const LanguageContext = createContext(null)

function getInitialLang() {
  try {
    const saved = localStorage.getItem('vipnet-lang')
    if (saved === 'FR' || saved === 'EN') return saved
  } catch {
    // ignore storage errors
  }
  return 'FR'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'EN' ? 'en' : 'fr'
    try {
      localStorage.setItem('vipnet-lang', lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  const value = useMemo(() => {
    const isEn = lang === 'EN'
    return {
      lang,
      setLang,
      site: isEn ? SITE_EN : SITE,
      navMenu: isEn ? NAV_MENU_EN : NAV_MENU,
      homeData: isEn ? HOME_DATA_EN : HOME_DATA,
      aboutData: isEn ? ABOUT_DATA_EN : ABOUT_DATA,
      servicePages: isEn ? SERVICE_PAGES_EN : SERVICE_PAGES,
      contactsData: isEn ? CONTACTS_DATA_EN : CONTACTS_DATA,
      ui: UI_TEXT[lang],
    }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
