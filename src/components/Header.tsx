import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { CloseIcon, MenuIcon } from './Icons'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-menu-open' : ''}`}>
      <div className="wrap header-inner">
        <a className="brand" href="#top" onClick={close}>
          <span className="brand-mark" aria-hidden="true">
            {site.brand.shortName}
          </span>
          <span className="brand-text">
            <span className="brand-name">{site.brand.name}</span>
            <span className="brand-handle">@{site.brand.creatorHandle}</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {site.nav.map((item) => (
            <a key={item.id} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="btn btn-ghost header-cta"
          href={site.community.discordUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {site.community.joinLabel}
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <CloseIcon className="icon" /> : <MenuIcon className="icon" />}
        </button>
      </div>

      <div id="mobile-nav" className={`nav-mobile${open ? ' is-open' : ''}`} hidden={!open}>
        <nav className="wrap" aria-label="Mobile">
          {site.nav.map((item) => (
            <a key={item.id} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
          <a
            className="btn btn-primary"
            href={site.community.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            {site.community.joinLabel}
          </a>
        </nav>
      </div>
    </header>
  )
}
