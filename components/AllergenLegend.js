'use client'
import { useLang } from '../lib/lang'
import { ALLERGENS, ADDITIVES } from '../lib/menuData'
import { T } from '../lib/translations'

export default function AllergenLegend() {
  const { lang } = useLang()
  const tx = T[lang]
  return (
    <div className="allergen-block">
      <p className="allergen-title">{tx.allergens.title}</p>
      <div className="allergen-grid">
        {Object.entries(ALLERGENS).map(([k, v]) => (
          <div key={k} className="allergen-row">
            <span className="allergen-key">{k}</span>
            <span>{v[lang]}</span>
          </div>
        ))}
      </div>
      <p className="allergen-title" style={{ marginTop: '1.5rem' }}>{tx.allergens.additives}</p>
      <div className="allergen-grid">
        {Object.entries(ADDITIVES).map(([k, v]) => (
          <div key={k} className="allergen-row">
            <span className="allergen-key">{k}</span>
            <span>{v[lang]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
