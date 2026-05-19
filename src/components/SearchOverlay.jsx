import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { MENU } from '../lib/data.js';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';

export default function SearchOverlay({ lang, onClose }) {
  const t     = T[lang].search;
  const isRTL = lang === 'ar';
  const [q, setQ] = useState('');

  const results = q.length > 1
    ? MENU.filter(i =>
        i.name[lang].toLowerCase().includes(q.toLowerCase()) ||
        i.desc[lang].toLowerCase().includes(q.toLowerCase())
      )
    : [];

  // Close on Escape
  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [onClose]);

  return (
    <div
      className="search-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Close */}
      <button
        onClick={onClose}
        aria-label="Close search"
        style={{ position: 'absolute', top: 24, [isRTL ? 'left' : 'right']: 24, background: 'transparent', border: 'none', color: `${P.cream}80`, cursor: 'pointer' }}
      >
        <X size={24} />
      </button>

      {/* Input */}
      <div style={{ width: '100%', maxWidth: 600, position: 'relative' }}>
        <Search
          size={18}
          color={`${P.brown}55`}
          style={{ position: 'absolute', top: '50%', [isRTL ? 'right' : 'left']: 18, transform: 'translateY(-50%)', pointerEvents: 'none' }}
        />
        <input
          autoFocus
          className="search-input"
          placeholder={t.placeholder}
          value={q}
          onChange={e => setQ(e.target.value)}
          aria-label={t.placeholder}
          aria-controls="search-results"
        />
      </div>

      {/* Results */}
      {q.length > 1 && (
        <div
          id="search-results"
          role="listbox"
          style={{ width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto', maxHeight: '60vh' }}
        >
          {results.length === 0 ? (
            <p style={{ color: `${P.cream}55`, fontSize: 14, textAlign: 'center', padding: '24px 0' }}>
              {t.noResults}
            </p>
          ) : results.map(item => (
            <div
              key={item.id}
              className="a-scale-in"
              role="option"
              style={{ background: 'white', borderRadius: 14, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'default' }}
            >
              <span style={{ fontSize: 28, flexShrink: 0 }}>{item.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: P.espresso, marginBottom: 2 }}>{item.name[lang]}</div>
                <div style={{ fontSize: 12, color: `${P.brown}80` }}>{item.desc[lang]}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: P.espresso, flexShrink: 0 }}>{item.price} SAR</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
