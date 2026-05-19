import { useState, useEffect, useCallback } from 'react';
import GlobalStyles       from './components/GlobalStyles.jsx';
import TopNav             from './components/TopNav.jsx';
import Hero               from './components/Hero.jsx';
import TopPicksCarousel   from './components/TopPicksCarousel.jsx';
import SmartMenuGrid      from './components/SmartMenuGrid.jsx';
import StorySection       from './components/StorySection.jsx';
import OrderHistory       from './components/OrderHistory.jsx';
import ReceiptDrawer      from './components/ReceiptDrawer.jsx';
import SearchOverlay      from './components/SearchOverlay.jsx';
import BottomNav          from './components/BottomNav.jsx';
import Footer             from './components/Footer.jsx';
import { MENU }           from './lib/data.js';

export default function App() {
  // ── Global state ────────────────────────────────────────────
  const [lang,        setLang]        = useState('en');
  const [cart,        setCart]        = useState([]);
  const [scrolled,    setScrolled]    = useState(false);
  const [cartOpen,    setCartOpen]    = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [activeNav,   setActiveNav]   = useState('menu');

  const isRTL = lang === 'ar';

  // ── Scroll listener (navbar shrink) ─────────────────────────
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // ── Cart operations ─────────────────────────────────────────
  const addToCart = useCallback((item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart(prev =>
      prev
        .map(c => c.id === id ? { ...c, qty: c.qty + delta } : c)
        .filter(c => c.qty > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const repeatOrder = useCallback((items) => {
    items.forEach(oi => {
      const item = MENU.find(m => m.id === oi.id);
      if (item) {
        for (let i = 0; i < oi.qty; i++) addToCart(item);
      }
    });
    setCartOpen(true);
  }, [addToCart]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // ── Render ───────────────────────────────────────────────────
  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} style={{ minHeight: '100vh' }}>
      <GlobalStyles />

      <TopNav
        lang={lang}
        setLang={setLang}
        scrolled={scrolled}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
      />

      <main id="main-content">
        <Hero
          lang={lang}
          onExploreMenu={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
        />
        <TopPicksCarousel lang={lang} onAdd={addToCart} />
        <SmartMenuGrid    lang={lang} onAdd={addToCart} />
        <StorySection     lang={lang} />
        <OrderHistory     lang={lang} onRepeat={repeatOrder} />
      </main>

      <Footer lang={lang} />

      {/* Floating bottom nav (mobile) */}
      <BottomNav
        lang={lang}
        active={activeNav}
        setActive={setActiveNav}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
      />

      {/* Receipt drawer */}
      {cartOpen && (
        <ReceiptDrawer
          lang={lang}
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onClear={clearCart}
        />
      )}

      {/* Search overlay */}
      {searchOpen && (
        <SearchOverlay lang={lang} onClose={() => setSearchOpen(false)} />
      )}

      {/* Spacer so content isn't hidden under bottom nav */}
      <div style={{ height: 80 }} aria-hidden="true" />
    </div>
  );
}
