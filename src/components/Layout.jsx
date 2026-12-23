import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { FiberRail } from './FiberRail'

export function Layout({ theme, onToggleTheme, children }) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <>
      <FiberRail />
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <main id="contenu-principal">{children}</main>
      <Footer />
    </>
  )
}
