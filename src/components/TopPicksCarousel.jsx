import { useState } from 'react';
import { TrendingUp, Plus, Check } from 'lucide-react';
import { MENU } from '../lib/data.js';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';
import { useScrollVisible } from '../lib/useScrollVisible.js';

function AddBtn({ item, lang, onAdd }) {
  const [added, setAdded] = useState(false);
  const t = T[lang];
  const handle = () => { onAdd(item); setAdded(true); setTimeout(() => setAdded(false), 1800); };
  return (
    <button className={`add-btn${added ? ' added' : ''}`} onClick={handle} aria-label={added ? t.added : t.addToCart}>
      {added ? <Check size={13} /> : <Plus size={13} />}
    </button>
  );
}

export default function TopPicksCarousel({ lang, onAdd }) {
  const t     = T[lang];
  const isRTL = lang === 'ar';
  const serif = isRTL ? 'serif-ar' : 'serif-en';
  const picks = MENU.filter(i => i.top);
  const [ref, vis] = useScrollVisible();

  return (
    <section ref={ref} style={{ padding: '60px 32px 20px', background: P.creamWarm, overflowX: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div className={`scroll-fade${vis ? ' visible' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <TrendingUp size={16} color={P.sage} />
          <h2 className={serif} style={{ fontSize: 'clamp(22px,3vw,32px)', fontWeight: 700, color: P.espresso, letterSpacing: '-.01em' }}>{t.topPicks}</h2>
        </div>

        <div className="carousel-track" style={{ direction: isRTL ? 'rtl' : 'ltr' }} role="list" aria-label={t.topPicks}>
          {picks.map((item, i) => (
            <div
              key={item.id}
              className={`carousel-card scroll-fade${vis ? ' visible' : ''}`}
              style={{ transitionDelay: `${i * .07}s` }}
              role="listitem"
            >
              <div style={{ fontSize: 40, marginBottom: 14, lineHeight: 1 }}>{item.emoji}</div>
              <div style={{ fontSize: 12, color: P.sage, fontWeight: 500, letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 6 }}>
                {t.categories[item.cat]}
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: P.espresso, marginBottom: 6, lineHeight: 1.3 }}>{item.name[lang]}</h3>
              <p style={{ fontSize: 12, color: `${P.brown}80`, lineHeight: 1.6, marginBottom: 14, fontStyle: 'italic' }}>{item.notes[lang]}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={serif} style={{ fontSize: 18, fontWeight: 700, color: P.espresso }}>
                  {item.price} <span style={{ fontSize: 11, fontWeight: 400 }}>SAR</span>
                </span>
                <AddBtn item={item} lang={lang} onAdd={onAdd} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
