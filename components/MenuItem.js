'use client'
import { Leaf } from 'lucide-react'
import { useLang } from '../lib/lang'
import { ALLERGENS, ADDITIVES } from '../lib/menuData'
import { T } from '../lib/translations'

export default function MenuItem({ item }) {
  const { lang } = useLang()
  const tx = T[lang]
  const name = item[lang] || item.de
  const desc = item[lang === 'de' ? 'descDe' : 'descEn']

  return (
    <div className="menu-item" role="listitem">
      <div className="item-name">
        {item.code && <span style={{ fontSize: 9, color: 'var(--dimmest)', letterSpacing: '.1em', minWidth: 28, paddingTop: 2 }}>{item.code}</span>}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', flexWrap: 'wrap' }}>
            {name}
            {item.veg && <span className="tag-veg" style={{ fontSize: 9, border: '1px solid rgba(100,160,100,0.3)', color: 'rgba(120,180,120,0.8)', padding: '1px 4px', borderRadius: 1, display: 'inline-flex', alignItems: 'center', gap: 2 }}><Leaf size={9} />{tx.menu.veg}</span>}
          </div>
          {desc && <div className="item-desc">{desc}</div>}
          {item.portions && <div className="item-portions">{tx.menu.portions}</div>}
          {(item.allergens?.length > 0 || item.additives?.length > 0) && (
            <div className="item-tags">
              {item.allergens?.map(a => (
                <span key={a} className="tag-a" title={ALLERGENS[a]?.[lang]} aria-label={ALLERGENS[a]?.[lang]}>{a}</span>
              ))}
              {item.additives?.map(n => (
                <span key={n} className="tag-add" title={ADDITIVES[n]?.[lang]} aria-label={ADDITIVES[n]?.[lang]}>{n}</span>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="item-price">{item.price}</div>
    </div>
  )
}
