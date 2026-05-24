'use client'
import { ChevronRight } from 'lucide-react'
import { useLang } from '../../lib/lang'
import { T } from '../../lib/translations'

export default function ContactClient() {
  const { lang } = useLang()
  const tx = T[lang].contact

  return (
    <div style={{ paddingTop: 'var(--nav-h)' }}>
      <section className="section">
        <div className="wrap">
          <p className="section-kicker">{tx.label}</p>
          <div className="contact-layout">
            <div>
              <div className="contact-block">
                <p className="contact-label">{tx.addrLabel}</p>
                <p className="contact-val">
                  {tx.addr.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
                </p>
                <a href="https://maps.google.com/?q=Hochkreuzallee+75+Bonn" target="_blank" rel="noopener noreferrer"
                  className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', gap: 2, marginTop: '.75rem', fontSize: 10 }}>
                  {tx.directions}<ChevronRight size={12} />
                </a>
              </div>
              <div className="contact-block">
                <p className="contact-label">{tx.phoneLabel}</p>
                <p className="contact-val"><a href="tel:+4922844681555">{tx.phone}</a></p>
              </div>
              <div className="contact-block">
                <p className="contact-label">{tx.hoursLabel}</p>
                <p className="contact-val">
                  {tx.dinner}<br />
                  {tx.lunch}<br />
                  <span style={{ color: 'var(--dimmest)' }}>{tx.closed}</span>
                </p>
              </div>
            </div>
            <div className="map-wrap" role="img" aria-label={lang === 'de' ? 'Karte: Hochkreuzallee 75, Bonn' : 'Map: Hochkreuzallee 75, Bonn'}>
              <iframe
                title="Norivu location"
                src="https://maps.google.com/maps?q=Norivu+Hochkreuzallee+75+Bonn&output=embed&z=16"
                allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
