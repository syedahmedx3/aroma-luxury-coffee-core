import { Coffee, Search, ShoppingCart } from 'lucide-react';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';

export default function TopNav({ lang, setLang, scrolled, cartCount, onCartOpen, onSearchOpen }) {
  const t       = T[lang];
  const isRTL   = lang === 'ar';
  const serif   = isRTL ? 'serif-ar' : 'serif-en';

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60,
        padding: scrolled ? '10px 32px' : '18px 32px',
        transition: 'all .4s ease',
        background: scrolled ? undefined : 'transparent',
      }}
      className={scrolled ? 'glass-nav' : ''}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>

        {/* Logo */}
        <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }} aria-label="Aroma & Co. Home">
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: P.espresso, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Coffee size={16} color={P.cream} />
          </div>
          <div>
            <div className={serif} style={{ fontSize: 19, fontWeight: 700, color: P.espresso, lineHeight: 1 }}>{t.brand}</div>
            <div style={{ fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: P.sage, fontWeight: 500 }}>{t.brandSub}</div>
          </div>
        </a>

        {/* Desktop nav links */}
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {Object.entries(t.nav).map(([k, label]) => (
            <a
              key={k}
              href={`#${k}`}
              style={{ textDecoration: 'none', fontSize: 13, fontWeight: 500, color: P.espresso, opacity: .65, transition: 'opacity .2s' }}
              onMouseEnter={e => { e.currentTarget.style.opacity = 1; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = .65; }}
            >{label}</a>
          ))}
        </div>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>

          {/* Language switcher */}
          <div className="lang-switch" role="group" aria-label="Language switcher">
            <button className={`lang-pill${lang === 'en' ? ' active' : ''}`} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
            <button className={`lang-pill${lang === 'ar' ? ' active' : ''}`} onClick={() => setLang('ar')} aria-pressed={lang === 'ar'}>AR</button>
          </div>

          {/* Search */}
          <button
            onClick={onSearchOpen}
            aria-label="Open search"
            style={{ background: 'transparent', border: `1.5px solid ${P.espresso}28`, borderRadius: '50%', width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: P.espresso, transition: 'all .2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = `${P.espresso}08`; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
          >
            <Search size={16} />
          </button>

          {/* Cart */}
          <button
            onClick={onCartOpen}
            aria-label={`Open cart, ${cartCount} items`}
            style={{ position: 'relative', background: 'transparent', border: `1.5px solid ${P.espresso}28`, borderRadius: 100, padding: '9px 16px', display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', color: P.espresso, fontSize: 13, fontWeight: 500, fontFamily: 'inherit', transition: 'all .2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = P.espresso; e.currentTarget.style.background = `${P.espresso}06`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = `${P.espresso}28`; e.currentTarget.style.background = 'transparent'; }}
          >
            <ShoppingCart size={15} />
            {cartCount > 0 && (
              <span style={{ background: P.sage, color: 'white', borderRadius: '50%', width: 18, height: 18, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
