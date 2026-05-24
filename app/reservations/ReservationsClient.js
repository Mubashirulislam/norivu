'use client'
import { useLang } from '../../lib/lang'
import { T } from '../../lib/translations'

export default function ReservationsClient() {
  const { lang } = useLang()
  const tx = T[lang].reserve

  return (
    <div style={{ paddingTop: 'var(--nav-h)' }}>
      <section className="section">
        <div className="wrap">
          <p className="section-kicker">{tx.label}</p>
          <div className="reserve-layout">
            <div>
              <p style={{ fontSize: 13, color: 'var(--dim)', marginBottom: '1.5rem' }}>{tx.sub}</p>
              <div className="reserve-big">
                <a href="tel:+4922844681555">{tx.phone}</a>
              </div>
              <p className="reserve-or">{tx.orLabel}</p>
              <a href="mailto:info@norivu.de" className="reserve-email">{tx.email}</a>
              <p className="reserve-note">{tx.note}</p>
            </div>
            <div className="reserve-hours">
              <div className="reserve-hours-row">
                <span className="rh-day">{tx.dinner}</span>
                <span className="rh-time">{tx.dinnerTime}</span>
              </div>
              <div className="reserve-hours-row">
                <span className="rh-day">{tx.lunch}</span>
                <span className="rh-time">{tx.lunchTime}</span>
              </div>
              <div className="reserve-hours-row">
                <span className="rh-day">{tx.sunday}</span>
                <span className="rh-closed">{tx.closed}</span>
              </div>
              <p style={{ marginTop: '2rem', fontSize: 11, color: 'var(--dimmest)', lineHeight: 1.7 }}>
                Hochkreuzallee 75 · 53175 Bonn-Friesdorf
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
