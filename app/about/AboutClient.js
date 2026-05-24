'use client'
import Link from 'next/link'
import { useLang } from '../../lib/lang'
import { T } from '../../lib/translations'

export default function AboutClient() {
  const { lang } = useLang()
  const tx = T[lang].about

  return (
    <div style={{ paddingTop: 'var(--nav-h)' }}>
      <section className="section">
        <div className="wrap">
          <p className="section-kicker">{tx.label}</p>
          <div className="about-layout">
            <div>
              <h1 className="about-large">
                {tx.h1a}
                <em>{tx.h1b}</em>
              </h1>
            </div>
            <div>
              <div className="about-body">
                <p>{tx.p1}</p>
                <p>{tx.p2}</p>
                <p>{tx.p3}</p>
              </div>
              <div className="about-sig">{tx.sig}</div>
              <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/reservations" className="btn-outline">{T[lang].nav.reserve}</Link>
                <Link href="/menu" className="btn-ghost">{T[lang].nav.menu}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
