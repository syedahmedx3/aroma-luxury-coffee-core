import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';

export default function MenuCard({ item, lang, onAdd }) {
  const [added, setAdded] = useState(false);
  const t     = T[lang];
  const isRTL = lang === 'ar';
  const serif = isRTL ? 'serif-ar' : 'serif-en';

  const handleAdd = () => {
    onAdd(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="menu-card">
      <div className="glass-card-overlay" />

      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <span style={{ fontSize: 38, lineHeight: 1 }}>{item.emoji}</span>
        <div style={{ textAlign: isRTL ? 'left' : 'right' }}>
          <div className={serif} style={{ fontSize: 22, fontWeight: 700, color: P.espresso, lineHeight: 1 }}>
            {item.price} <span style={{ fontSize: 13, fontWeight: 400 }}>SAR</span>
          </div>
          <div style={{ fontSize: 11, color: P.sage, marginTop: 2 }}>{item.cal} kcal</div>
        </div>
      </div>

      <h3 style={{ fontSize: 15, fontWeight: 600, color: P.espresso, marginBottom: 5, lineHeight: 1.3 }}>
        {item.name[lang]}
      </h3>
      <p style={{ fontSize: 12.5, color: `${P.brown}88`, lineHeight: 1.65, marginBottom: 10 }}>
        {item.desc[lang]}
      </p>
      <p style={{ fontSize: 12, fontStyle: 'italic', color: P.sage, marginBottom: 14, letterSpacing: '.01em' }}>
        {item.notes[lang]}
      </p>

      {/* Footer row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {item.tags.map(tag => (
            <span key={tag} className={`tag tag-${tag}`}>
              {tag === 'vegan' ? '🌱 Vegan' : tag === 'gf' ? 'GF' : 'Veg'}
            </span>
          ))}
        </div>
        <button
          className={`add-btn${added ? ' added' : ''}`}
          onClick={handleAdd}
          aria-label={added ? t.added : t.addToCart}
        >
          {added ? <Check size={15} /> : <Plus size={15} />}
        </button>
      </div>
    </div>
  );
}
