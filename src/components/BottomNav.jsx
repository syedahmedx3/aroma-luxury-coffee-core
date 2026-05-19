import { Menu as MenuIcon, Search, ShoppingCart, User } from 'lucide-react';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';

export default function BottomNav({ lang, active, setActive, cartCount, onCartOpen, onSearchOpen }) {
  const t     = T[lang].bottomNav;
  const isRTL = lang === 'ar';

  const items = [
    {
      key: 'menu', icon: MenuIcon, label: t.menu,
      action: () => { setActive('menu'); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); },
    },
    {
      key: 'search', icon: Search, label: t.search,
      action: () => { setActive('search'); onSearchOpen(); },
    },
    {
      key: 'cart', icon: ShoppingCart, label: t.cart, badge: cartCount,
      action: () => { setActive('cart'); onCartOpen(); },
    },
    {
      key: 'account', icon: User, label: t.account,
      action: () => setActive('account'),
    },
  ];

  return (
    <nav
      className="bottom-nav"
      role="navigation"
      aria-label="Mobile navigation"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {items.map(item => {
        const Icon = item.icon;
        return (
          <button
            key={item.key}
            className={`bnav-btn${active === item.key ? ' active' : ''}`}
            onClick={item.action}
            aria-label={item.label}
            aria-current={active === item.key ? 'page' : undefined}
          >
            <span style={{ position: 'relative' }}>
              <Icon size={20} />
              {item.badge > 0 && (
                <span style={{
                  position: 'absolute', top: -5, [isRTL ? 'left' : 'right']: -6,
                  background: P.latte, color: P.espresso,
                  borderRadius: '50%', width: 15, height: 15,
                  fontSize: 9, fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {item.badge}
                </span>
              )}
            </span>
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
