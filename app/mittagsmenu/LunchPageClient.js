'use client'
import { useLang } from '../../lib/lang'
import { t } from '../../lib/translations'
import { lunchData } from '../../lib/menuData'
import MenuItem from '../../components/MenuItem'
import AllergenLegend from '../../components/AllergenLegend'
import FadeIn from '../../components/FadeIn'

export default function LunchPageClient() {
  const { lang } = useLang()
  const tx = t[lang]

  return (
    <div style={{ paddingTop: 'var(--nav-h)' }}>
      <div className="section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <p className="section-tag">Norivu</p>
              <h1 className="section-title display">
                {lang === 'de' ? <><em>Mittags</em>menü</> : <>Lunch <em>menu</em></>}
              </h1>
              <p className="section-sub">{tx.lunch.subtitle}</p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div
              style={{
                background: 'var(--bg2)',
                border: '1px solid var(--rule)',
                borderLeft: '3px solid var(--white)',
                borderRadius: '2px',
                padding: '1rem 1.5rem',
                marginBottom: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
              role="note"
            >
              <span style={{ color: 'var(--white)', fontSize: '0.8rem' }}>✦</span>
              <p style={{ fontSize: '0.82rem', color: 'var(--dim)' }}>
                {lang === 'de'
                  ? 'Das Mittagsmenü wird von Montag bis Donnerstag von 12:00 bis 14:00 Uhr angeboten.'
                  : 'The lunch menu is available Monday to Thursday from 12:00 to 2:00 pm.'}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <section aria-labelledby="lunch-heading">
              <h2 id="lunch-heading" className="menu-section-title">
                {lang === 'de' ? 'Tagesgerichte' : 'Daily dishes'}
              </h2>
              <div role="list">
                {lunchData.map(item => <MenuItem key={item.code} item={item} />)}
              </div>
            </section>
          </FadeIn>

          <FadeIn delay={200}>
            <div style={{ marginTop: '3rem' }}>
              <h2 className="menu-section-title">{lang === 'de' ? 'Beilagen' : 'Side dishes'}</h2>
              <div role="list">
                {[
                  { code: 'B1', de: 'Kimchi', en: 'Kimchi', descDe: 'Scharf eingelegter Chinakohl', descEn: 'Spicy pickled Chinese cabbage', price: '2,90 €', allergens: ['D'], additives: [], veg: true },
                  { code: 'B2', de: 'Danmuji', en: 'Danmuji', descDe: 'Eingelegter Rettich', descEn: 'Pickled radish', price: '2,50 €', allergens: [], additives: [2], veg: true },
                  { code: 'B3', de: 'Wakame mit Gurke', en: 'Wakame with Cucumber', descDe: 'Seealgen-Salat', descEn: 'Seaweed salad with cucumber', price: '2,90 €', allergens: ['A','K','M'], additives: [], veg: true },
                  { code: 'B4', de: 'Eingelegter Ingwer', en: 'Pickled Ginger', price: '2,50 €', allergens: [], additives: [], veg: true },
                  { code: 'B5', de: 'Portion Reis', en: 'Rice', price: '2,50 €', allergens: [], additives: [], veg: true },
                ].map(item => <MenuItem key={item.code} item={item} />)}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={250}><AllergenLegend /></FadeIn>
        </div>
      </div>
    </div>
  )
}
