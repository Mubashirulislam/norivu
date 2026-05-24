'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { X, Menu } from 'lucide-react'
import { useLang } from '../lib/lang'
import { T } from '../lib/translations'

export default function Nav() {
  const { lang, setLang } = useLang()
  const tx = T[lang]
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <nav className="nav" role="navigation" aria-label="Main navigation">
        <div className="nav-inner">
          <Link href="/" className="nav-logo" aria-label="Norivu — Startseite">
            <Image src="/Norivu-logo.svg" alt="Norivu" width={120} height={30} style={{ height: 20, width: 'auto' }} priority />
          </Link>
          <div className="nav-right">
            <ul className="nav-links" role="list">
              <li><Link href="/menu">{tx.nav.menu}</Link></li>
              <li><Link href="/mittagsmenu">{tx.nav.lunch}</Link></li>
              <li><Link href="/about">{tx.nav.about}</Link></li>
              <li><Link href="/contact">{tx.nav.contact}</Link></li>
            </ul>
            <div className="nav-lang" aria-label="Language / Sprache">
              <button className={lang === 'de' ? 'active' : ''} onClick={() => setLang('de')} aria-pressed={lang === 'de'}>DE</button>
              <span aria-hidden="true">·</span>
              <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
            </div>
            <Link href="/reservations" className="nav-reserve">{tx.nav.reserve}</Link>
            <button className="nav-burger" onClick={() => setOpen(o => !o)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <div className={`nav-mobile${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Navigation" aria-hidden={!open}>
        <Link href="/" onClick={() => setOpen(false)}>Norivu</Link>
        <Link href="/menu" onClick={() => setOpen(false)}>{tx.nav.menu}</Link>
        <Link href="/mittagsmenu" onClick={() => setOpen(false)}>{tx.nav.lunch}</Link>
        <Link href="/about" onClick={() => setOpen(false)}>{tx.nav.about}</Link>
        <Link href="/contact" onClick={() => setOpen(false)}>{tx.nav.contact}</Link>
        <Link href="/reservations" onClick={() => setOpen(false)} style={{ color: 'var(--white)' }}>{tx.nav.reserve}</Link>
        <div className="nav-lang" style={{ marginTop: '2rem' }}>
          <button className={lang === 'de' ? 'active' : ''} onClick={() => setLang('de')}>DE</button>
          <span>·</span>
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
        </div>
      </div>
    </>
  )
}
