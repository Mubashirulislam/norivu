'use client'
import { useState } from 'react'
import { useLang } from '../../lib/lang'
import { T } from '../../lib/translations'
import { FOOD, DRINKS, COCKTAILS, WINE } from '../../lib/menuData'
import MenuSection from '../../components/MenuSection'
import AllergenLegend from '../../components/AllergenLegend'

export default function MenuClient() {
  const { lang } = useLang()
  const tx = T[lang]
  const tabs = tx.menu.tabs
  const [tab, setTab] = useState('food')

  const sets = { food: FOOD, drinks: DRINKS, cocktails: COCKTAILS, wine: WINE }

  return (
    <div className="menu-page">
      {/* Tab bar — sticky under nav */}
      <div className="wrap">
        <nav className="tab-bar" role="tablist" aria-label={lang === 'de' ? 'Menü-Kategorien' : 'Menu categories'}>
          <p style={{ fontSize: 10, color: 'var(--dimmest)', letterSpacing: '.1em', marginRight: 'auto', alignSelf: 'center' }}>
            {tx.menu.allergenNote}
          </p>
          {Object.entries(tabs).map(([key, label]) => (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              className={`tab-btn${tab === key ? ' active' : ''}`}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      <div className="wrap menu-body" role="tabpanel">
        {/* FOOD */}
        {tab === 'food' && (
          <>
            {FOOD.map((sec, i) => <MenuSection key={i} section={sec} />)}
            <AllergenLegend />
          </>
        )}

        {/* DRINKS */}
        {tab === 'drinks' && (
          <>
            {DRINKS.map((sec, i) => <MenuSection key={i} section={sec} />)}
            <AllergenLegend />
          </>
        )}

        {/* COCKTAILS */}
        {tab === 'cocktails' && (
          <>
            {COCKTAILS.map((sec, i) => <MenuSection key={i} section={sec} />)}
            <AllergenLegend />
          </>
        )}

        {/* WINE */}
        {tab === 'wine' && (
          <>
            <p style={{ fontSize: 10, color: 'var(--dimmest)', marginBottom: '2rem' }}>{tx.menu.wineNote}</p>
            {WINE.map((sec, i) => <MenuSection key={i} section={sec} />)}
            <AllergenLegend />
          </>
        )}
      </div>
    </div>
  )
}
