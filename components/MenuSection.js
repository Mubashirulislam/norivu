'use client'
import { useLang } from '../lib/lang'
import MenuItem from './MenuItem'

export default function MenuSection({ section }) {
  const { lang } = useLang()
  const name = section[lang] || section.de
  const desc = section[lang === 'de' ? 'descDe' : 'descEn']
  return (
    <div className="cat-block" id={`cat-${section.key}`}>
      <div className="cat-label-wrap" aria-hidden="true">
        <span className="cat-label">{name}</span>
      </div>
      <div className="cat-content">
        <div className="cat-head">
          <h2 className="cat-name">{name}</h2>
          {desc && <span className="cat-desc">{desc}</span>}
        </div>
        <div role="list">
          {section.items.map((item, i) => <MenuItem key={i} item={item} />)}
        </div>
      </div>
    </div>
  )
}
