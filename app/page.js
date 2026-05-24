'use client'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useLang } from '../lib/lang'
import { T } from '../lib/translations'

export default function Home() {
  const { lang } = useLang()
  const tx = T[lang]
  const h = tx.hero

  return (
    <>
      {/* HERO */}
      <section className="hero" aria-label="Norivu Restaurant">

        {/* Korean character texture */}
        <div className="hero-korean" aria-hidden="true">노리부</div>

        {/* Big headline — left-anchored, not centered */}
        <div className="hero-headline">
          <h1>
            {h.h1a}
            <em>{h.h1b}</em>
          </h1>
        </div>

        {/* Bottom info bar */}
        <div className="hero-bar" role="contentinfo">
          <div className="hero-bar-cell">
            <p className="hero-bar-label">{h.addrLabel}</p>
            <p className="hero-bar-value">
              {h.addr.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
            </p>
          </div>
          <div className="hero-bar-cell">
            <p className="hero-bar-label">{h.hoursLabel}</p>
            <p className="hero-bar-value">
              {h.dinner}<br />
              {h.lunch}<br />
              <span style={{ color: 'var(--dimmest)' }}>{h.closed}</span>
            </p>
          </div>
          <div className="hero-bar-cell">
            <p className="hero-bar-label">{h.ctaLabel}</p>
            <div className="hero-bar-links">
              <Link href="/menu" className="btn-outline">{h.menuCta}</Link>
              <Link href="/reservations" className="btn-outline">{h.reserveCta}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* DISHES */}
      <section className="section" aria-labelledby="dishes-heading">
        <div className="wrap">
          <p className="section-kicker" id="dishes-heading">{lang === 'de' ? 'Auswahl' : 'Selection'}</p>
          <div className="dishes-grid" role="list">
            {tx.dishes.map((d, i) => (
              <div key={i} className="dish-cell" role="listitem">
                <p className="dish-num">0{i + 1}</p>
                <p className="dish-name">{d.name}</p>
                <p className="dish-desc">{d.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/menu" className="btn-outline">{tx.nav.menu}</Link>
            <Link href="/mittagsmenu" className="btn-ghost">{tx.nav.lunch}</Link>
          </div>
        </div>
      </section>

      {/* HOURS */}
      <section className="section" aria-labelledby="hours-heading">
        <div className="wrap">
          <p className="section-kicker" id="hours-heading">{tx.hoursLabel}</p>
          <div role="list">
            {tx.hours.map((row, i) => (
              <div key={i} className="hours-row" role="listitem">
                <span className="hours-day">{row.day}</span>
                <span className="hours-time" style={row.closed ? { color: 'var(--dimmest)' } : {}}>{row.time}</span>
                <span className="hours-tag">{row.tag}</span>
              </div>
            ))}
            <div className="hours-row" role="listitem">
              <span className="hours-day">{lang === 'de' ? 'Kontakt' : 'Contact'}</span>
              <span className="hours-time"><a href="tel:+4922844681555">+49 228 4468 1555</a></span>
              <Link href="/reservations" className="btn-ghost" style={{ fontSize: 10, display: 'inline-flex', alignItems: 'center', gap: 2 }}>{tx.nav.reserve}<ChevronRight size={12} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
