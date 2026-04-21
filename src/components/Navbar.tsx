import { useCallback, useEffect, useState } from 'react'

type MenuItem = {
  label: string
  href: string
}

const menuItems: MenuItem[] = [
  { label: 'Ana Sayfa', href: '#ana-sayfa' },
  { label: 'Hakkımda', href: '#hakkimda' },
  { label: 'Deneyim', href: '#deneyim' },
  { label: 'Beceriler', href: '#beceriler' },
  { label: 'Projeler', href: '#projeler' },
  { label: 'İletişim', href: '#iletisim' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#ana-sayfa')

  const closeMenu = () => setIsMenuOpen(false)
  const menuId = 'ana-menu'

  const syncActiveFromHash = useCallback(() => {
    const hash = window.location.hash
    if (!hash) return
    if (menuItems.some((item) => item.href === hash)) {
      setActiveHref(hash)
    }
  }, [])

  const isNearPageBottom = useCallback(() => {
    const scrollY = window.scrollY
    const viewportH = window.innerHeight
    const docH = document.documentElement.scrollHeight
    const distanceToBottom = docH - (scrollY + viewportH)
    return distanceToBottom <= 72
  }, [])

  useEffect(() => {
    const sectionIds = menuItems.map((item) => item.href.replace('#', ''))
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0) return

    let raf = 0
    const scheduleActiveUpdate = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (isNearPageBottom()) {
          setActiveHref('#iletisim')
        }
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (isNearPageBottom()) {
          setActiveHref('#iletisim')
          return
        }

        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (!visibleEntry?.target.id) return
        setActiveHref(`#${visibleEntry.target.id}`)
      },
      {
        rootMargin: '-40% 0px -45% 0px',
        threshold: [0.2, 0.4, 0.65],
      },
    )

    sections.forEach((section) => observer.observe(section))

    syncActiveFromHash()
    scheduleActiveUpdate()

    window.addEventListener('scroll', scheduleActiveUpdate, { passive: true })
    window.addEventListener('resize', scheduleActiveUpdate)
    window.addEventListener('hashchange', syncActiveFromHash)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleActiveUpdate)
      window.removeEventListener('resize', scheduleActiveUpdate)
      window.removeEventListener('hashchange', syncActiveFromHash)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [isNearPageBottom, syncActiveFromHash])

  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMenuOpen])

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#ana-sayfa" className="brand" onClick={closeMenu}>
          Elif Zelal Müdüroğlu
        </a>

        <button
          type="button"
          className={`hamburger ${isMenuOpen ? 'is-open' : ''}`}
          aria-label="Menüyü aç veya kapat"
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id={menuId}
          className={`nav-menu ${isMenuOpen ? 'open' : ''}`}
          aria-label="Ana menü"
        >
          {menuItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => {
                setActiveHref(item.href)
                closeMenu()
              }}
              className={activeHref === item.href ? 'active' : ''}
              aria-current={activeHref === item.href ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
