'use client'
import { useLang } from '../../lib/lang'
import { T } from '../../lib/translations'
import { LUNCH, SIDES } from '../../lib/menuData'
import MenuItem from '../../components/MenuItem'
import MenuSection from '../../components/MenuSection'
import AllergenLegend from '../../components/AllergenLegend'

export default function LunchClient() {
  const { lang } = useLang()
  const tx = T[lang].lunch
  const sidesSection = { key: 'sides', de: 'Beilagen', en: 'Side dishes', items: SIDES }

  return (
    <div className="menu-page">
      <div className="wrap menu-body">
        <p className="section-kicker">{tx.label}</p>

        <p className="lunch-note">{tx.note}</p>

        <div className="cat-block">
          <div className="cat-label-wrap" aria-hidden="true">
            <span className="cat-label">{tx.main}</span>
          </div>
          <div className="cat-content">
            <div className="cat-head">
              <h1 className="cat-name">{tx.main}</h1>
              <span className="cat-desc">{tx.subtitle}</span>
            </div>
            <div role="list">
              {LUNCH.map((item, i) => <MenuItem key={i} item={item} />)}
            </div>
          </div>
        </div>

        <MenuSection section={sidesSection} />
        <AllergenLegend />
      </div>
    </div>
  )
}
