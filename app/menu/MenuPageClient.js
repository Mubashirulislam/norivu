'use client'
import { useState } from 'react'
import { useLang } from '../../lib/lang'
import { t } from '../../lib/translations'
import { menuData } from '../../lib/menuData'
import MenuItem from '../../components/MenuItem'
import AllergenLegend from '../../components/AllergenLegend'
import FadeIn from '../../components/FadeIn'

const TABS = ['food', 'drinks', 'wine', 'cocktails']

export default function MenuPageClient() {
  const { lang } = useLang()
  const tx = t[lang]
  const [tab, setTab] = useState('food')

  const tabLabels = {
    food: lang === 'de' ? 'Speisen' : 'Food',
    drinks: lang === 'de' ? 'Getränke' : 'Drinks',
    wine: lang === 'de' ? 'Wein' : 'Wine',
    cocktails: 'Cocktails',
  }

  return (
    <div style={{ paddingTop: 'var(--nav-h)' }}>
      <div className="section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <p className="section-tag">{lang === 'de' ? 'Norivu' : 'Norivu'}</p>
              <h1 className="section-title display">
                {lang === 'de' ? <><em>Speise</em>karte</> : <>Our <em>menu</em></>}
              </h1>
              <p className="section-sub">{tx.menu.allergenNote} — {tx.menu.allergenDetail}</p>
            </div>
          </FadeIn>

          {/* TABS */}
          <nav className="menu-tabs" role="tablist" aria-label={lang === 'de' ? 'Menü-Kategorien' : 'Menu categories'}>
            {TABS.map(tabKey => (
              <button
                key={tabKey}
                role="tab"
                aria-selected={tab === tabKey}
                className={`menu-tab${tab === tabKey ? ' active' : ''}`}
                onClick={() => setTab(tabKey)}
              >
                {tabLabels[tabKey]}
              </button>
            ))}
          </nav>

          {/* FOOD TAB */}
          {tab === 'food' && (
            <div role="tabpanel" aria-label={tabLabels.food}>
              {/* Appetizers */}
              <FadeIn>
                <section className="menu-section" aria-labelledby="sec-appetizer">
                  <h2 className="menu-section-title" id="sec-appetizer">{tx.menu.categories.appetizer}</h2>
                  <div role="list">{menuData.appetizers.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              {/* Sides */}
              <FadeIn delay={50}>
                <section className="menu-section" aria-labelledby="sec-sides">
                  <h2 className="menu-section-title" id="sec-sides">{tx.menu.categories.sides}</h2>
                  <div role="list">{menuData.sides.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              {/* Bibimbap */}
              <FadeIn delay={100}>
                <section className="menu-section" aria-labelledby="sec-bibimbap">
                  <h2 className="menu-section-title" id="sec-bibimbap">{tx.menu.categories.bibimbap}</h2>
                  <p className="menu-section-desc">{menuData.bibimbap[lang === 'de' ? 'descDe' : 'descEn']}</p>
                  <div role="list">{menuData.bibimbap.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              {/* Noodles: Japchae, Ramyon, Udon */}
              <FadeIn delay={150}>
                <section className="menu-section" aria-labelledby="sec-noodles">
                  <h2 className="menu-section-title" id="sec-noodles">{tx.menu.categories.noodles}</h2>

                  <p className="menu-subsection-label">{tx.menu.categories.japchae}</p>
                  <p className="menu-section-desc">{menuData.japchae[lang === 'de' ? 'descDe' : 'descEn']}</p>
                  <div role="list">{menuData.japchae.items.map(item => <MenuItem key={item.code} item={item} />)}</div>

                  <p className="menu-subsection-label" style={{marginTop:'1.5rem'}}>{tx.menu.categories.ramyon}</p>
                  <p className="menu-section-desc">{menuData.ramyon[lang === 'de' ? 'descDe' : 'descEn']}</p>
                  <div role="list">{menuData.ramyon.items.map(item => <MenuItem key={item.code} item={item} />)}</div>

                  <p className="menu-subsection-label" style={{marginTop:'1.5rem'}}>{tx.menu.categories.udon}</p>
                  <p className="menu-section-desc">{menuData.udon[lang === 'de' ? 'descDe' : 'descEn']}</p>
                  <div role="list">{menuData.udon.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              {/* Gimbap */}
              <FadeIn delay={200}>
                <section className="menu-section" aria-labelledby="sec-gimbap">
                  <h2 className="menu-section-title" id="sec-gimbap">{tx.menu.categories.gimbap}</h2>
                  <p className="menu-section-desc">{menuData.gimbap[lang === 'de' ? 'descDe' : 'descEn']}</p>
                  <div role="list">{menuData.gimbap.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              {/* Mandu */}
              <FadeIn delay={250}>
                <section className="menu-section" aria-labelledby="sec-mandu">
                  <h2 className="menu-section-title" id="sec-mandu">{tx.menu.categories.mandu}</h2>
                  <p className="menu-section-desc">{menuData.mandu[lang === 'de' ? 'descDe' : 'descEn']}</p>
                  <div role="list">{menuData.mandu.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              {/* Meat */}
              <FadeIn delay={300}>
                <section className="menu-section" aria-labelledby="sec-meat">
                  <h2 className="menu-section-title" id="sec-meat">{tx.menu.categories.meat}</h2>
                  <p className="menu-section-desc">{menuData.meat[lang === 'de' ? 'descDe' : 'descEn']}</p>
                  <div role="list">{menuData.meat.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              {/* Seafood */}
              <FadeIn delay={350}>
                <section className="menu-section" aria-labelledby="sec-seafood">
                  <h2 className="menu-section-title" id="sec-seafood">{tx.menu.categories.seafood}</h2>
                  <p className="menu-section-desc">{menuData.seafood[lang === 'de' ? 'descDe' : 'descEn']}</p>
                  <div role="list">{menuData.seafood.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              {/* Sets */}
              <FadeIn delay={400}>
                <section className="menu-section" aria-labelledby="sec-sets">
                  <h2 className="menu-section-title" id="sec-sets">{tx.menu.categories.sets}</h2>
                  <div role="list">{menuData.sets.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              {/* Desserts */}
              <FadeIn delay={450}>
                <section className="menu-section" aria-labelledby="sec-desserts">
                  <h2 className="menu-section-title" id="sec-desserts">{tx.menu.categories.desserts}</h2>
                  <div role="list">{menuData.desserts.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>

              <FadeIn delay={500}><AllergenLegend /></FadeIn>
            </div>
          )}

          {/* DRINKS TAB */}
          {tab === 'drinks' && (
            <div role="tabpanel" aria-label={tabLabels.drinks}>
              <FadeIn>
                <section className="menu-section" aria-labelledby="sec-hotdrinks">
                  <h2 className="menu-section-title" id="sec-hotdrinks">{tx.menu.categories.hotdrinks}</h2>
                  <div role="list">{menuData.hotdrinks.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>
              <FadeIn delay={50}>
                <section className="menu-section" aria-labelledby="sec-beer">
                  <h2 className="menu-section-title" id="sec-beer">{tx.menu.categories.beer}</h2>
                  <div role="list">{menuData.beer.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>
              <FadeIn delay={100}>
                <section className="menu-section" aria-labelledby="sec-spirits">
                  <h2 className="menu-section-title" id="sec-spirits">{tx.menu.categories.spirits}</h2>
                  <div role="list">{menuData.spirits.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>
              <FadeIn delay={150}>
                <section className="menu-section" aria-labelledby="sec-softdrinks">
                  <h2 className="menu-section-title" id="sec-softdrinks">{tx.menu.categories.softdrinks}</h2>
                  <div role="list">{menuData.softdrinks.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>
              <FadeIn delay={200}>
                <section className="menu-section" aria-labelledby="sec-juice">
                  <h2 className="menu-section-title" id="sec-juice">{tx.menu.categories.juice}</h2>
                  <div role="list">{menuData.juices.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>
              <FadeIn delay={250}>
                <section className="menu-section" aria-labelledby="sec-water">
                  <h2 className="menu-section-title" id="sec-water">{tx.menu.categories.water}</h2>
                  <div role="list">{menuData.water.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                </section>
              </FadeIn>
              <FadeIn delay={300}><AllergenLegend /></FadeIn>
            </div>
          )}

          {/* WINE TAB */}
          {tab === 'wine' && (
            <div role="tabpanel" aria-label={tabLabels.wine}>
              <FadeIn>
                <section className="menu-section" aria-labelledby="sec-wine">
                  <h2 className="menu-section-title" id="sec-wine">{tx.menu.categories.wine}</h2>
                  <p className="menu-section-desc">{lang === 'de' ? '0,75l Flasche / Glaspreis · ¹³ Enthält Sulfite' : '0.75l bottle / glass price · ¹³ Contains sulphites'}</p>

                  <div className="wine-subsection">
                    <p className="wine-subsection-label">Prosecco</p>
                    <div role="list">{menuData.wine.prosecco.map(item => <MenuItem key={item.code} item={item} />)}</div>
                  </div>

                  <div className="wine-subsection">
                    <p className="wine-subsection-label">{lang === 'de' ? 'Weißwein' : 'White Wine'}</p>
                    <div role="list">{menuData.wine.white.map(item => <MenuItem key={item.code} item={item} />)}</div>
                  </div>

                  <div className="wine-subsection">
                    <p className="wine-subsection-label">{lang === 'de' ? 'Rotwein' : 'Red Wine'}</p>
                    <div role="list">{menuData.wine.red.map(item => <MenuItem key={item.code} item={item} />)}</div>
                  </div>

                  <div className="wine-subsection">
                    <p className="wine-subsection-label">Rosé</p>
                    <div role="list">{menuData.wine.rose.map(item => <MenuItem key={item.code} item={item} />)}</div>
                  </div>
                </section>
              </FadeIn>
              <FadeIn delay={100}><AllergenLegend /></FadeIn>
            </div>
          )}

          {/* COCKTAILS TAB */}
          {tab === 'cocktails' && (
            <div role="tabpanel" aria-label="Cocktails">
              {[
                menuData.cocktailsGin,
                menuData.cocktailsRum,
                menuData.cocktailsTequila,
                menuData.cocktailsVodka,
                menuData.cocktailsWhiskey,
              ].map((group, i) => (
                <FadeIn key={i} delay={i * 60}>
                  <section className="menu-section" aria-labelledby={`sec-cocktail-${i}`}>
                    <h2 className="menu-section-title" id={`sec-cocktail-${i}`}>{group.label[lang]}</h2>
                    <div role="list">{group.items.map(item => <MenuItem key={item.code} item={item} />)}</div>
                  </section>
                </FadeIn>
              ))}
              <FadeIn delay={300}><AllergenLegend /></FadeIn>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
