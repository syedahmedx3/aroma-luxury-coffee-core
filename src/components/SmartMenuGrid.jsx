import { useState, useEffect } from 'react';
import { MENU, CATS } from '../lib/data.js';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';
import { useScrollVisible } from '../lib/useScrollVisible.js';
import MenuCard from './MenuCard.jsx';

export default function SmartMenuGrid({ lang, onAdd }) {
  const t       = T[lang];
  const isRTL   = lang === 'ar';
  const serif   = isRTL ? 'serif-ar' : 'serif-en';
  const [activeCat, setActiveCat]   = useState('all');
  const [inViewCat, setInViewCat]   = useState('espresso');
  const [ref, vis] = useScrollVisible();

  const nonAllCats = CATS.filter(c => c !== 'all');
  const groups     = nonAllCats.map(c => ({ key: c, label: t.categories[c], items: MENU.filter(i => i.cat === c) }));
  const display    = activeCat === 'all' ? groups : groups.filter(g => g.key === activeCat);

  // Highlight active category heading on scroll
  useEffect(() => {
    const observers = [];
    nonAllCats.forEach(key => {
      const el = document.getElementById(`cat-heading-${key}`);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setInViewCat(key); },
        { rootMargin: '-30% 0px -60% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, [activeCat]);

  const scrollToCat = (key) => {
    setActiveCat(key);
    if (key !== 'all') {
      setTimeout(() => {
        const el = document.getElementById(`cat-heading-${key}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  return (
    <section id="menu" ref={ref} style={{ padding: '0 32px 80px', background: P.creamWarm }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Section header */}
        <div className={`scroll-fade${vis ? ' visible' : ''}`} style={{ padding: '60px 0 0' }}>
          <div className="sec-label">Our Menu</div>
          <div className={serif} style={{ fontSize: 'clamp(32px,4.5vw,52px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-.02em', marginBottom: 4 }}>
            Crafted to order,<br /><em style={{ fontStyle: 'italic', color: P.latte }}>every single time.</em>
          </div>
        </div>

        {/* Sticky category tabs */}
        <div className="cat-tabs" role="tablist" aria-label="Menu categories">
          {CATS.map(c => (
            <button
              key={c}
              className={`cat-tab${activeCat === c ? ' active' : ''}`}
              role="tab"
              aria-selected={activeCat === c}
              onClick={() => scrollToCat(c)}
            >
              {t.categories[c]}
            </button>
          ))}
        </div>

        {/* Grouped items */}
        {display.map(group => (
          <div key={group.key}>
            <div
              id={`cat-heading-${group.key}`}
              className={`cat-heading${inViewCat === group.key ? ' in-view' : ''}`}
            >
              {group.label}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 16, marginBottom: 8 }}>
              {group.items.map((item, i) => (
                <div key={item.id} className={`scroll-fade${vis ? ' visible' : ''}`} style={{ transitionDelay: `${i * .07}s` }}>
                  <MenuCard item={item} lang={lang} onAdd={onAdd} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
