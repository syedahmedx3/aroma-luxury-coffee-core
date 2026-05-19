import { Clock, RotateCcw } from 'lucide-react';
import { MENU, ORDER_HISTORY } from '../lib/data.js';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';
import { useScrollVisible } from '../lib/useScrollVisible.js';

export default function OrderHistory({ lang, onRepeat }) {
  const t     = T[lang].orderHistory;
  const isRTL = lang === 'ar';
  const serif = isRTL ? 'serif-ar' : 'serif-en';
  const [ref, vis] = useScrollVisible();

  return (
    <section id="history" ref={ref} style={{ padding: '80px 32px', background: P.creamWarm }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div className={`scroll-fade${vis ? ' visible' : ''}`} style={{ marginBottom: 40 }}>
          <div className="sec-label">{t.label}</div>
          <h2 className={serif} style={{ fontSize: 'clamp(28px,3.5vw,44px)', fontWeight: 700, letterSpacing: '-.02em' }}>{t.h2}</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {ORDER_HISTORY.map((order, i) => {
            const vat   = Math.round(order.total * 0.15);
            const grand = order.total + vat;
            return (
              <div key={order.id} className={`receipt-card scroll-fade${vis ? ' visible' : ''}`} style={{ transitionDelay: `${i * .1}s` }}>

                {/* Receipt header */}
                <div className="receipt-header">
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: `${P.cream}55`, marginBottom: 2 }}>Order</div>
                    <div className={serif} style={{ fontSize: 18, fontWeight: 700, color: P.cream }}>{order.id}</div>
                  </div>
                  <div style={{ textAlign: isRTL ? 'left' : 'right' }}>
                    <div style={{ fontSize: 11, color: `${P.cream}55`, display: 'flex', alignItems: 'center', gap: 4, justifyContent: isRTL ? 'flex-start' : 'flex-end' }}>
                      <Clock size={10} /> {order.date}
                    </div>
                    <div className={serif} style={{ fontSize: 20, fontWeight: 700, color: P.latte, marginTop: 2 }}>{grand} SAR</div>
                  </div>
                </div>

                {/* Perforations */}
                <div className="receipt-perfs">
                  {Array.from({ length: 16 }).map((_, k) => <div key={k} className="receipt-perf" />)}
                </div>

                {/* Line items */}
                <div style={{ padding: '14px 20px' }}>
                  {order.items.map(oi => {
                    const item = MENU.find(m => m.id === oi.id);
                    if (!item) return null;
                    return (
                      <div key={oi.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontSize: 13 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span>{item.emoji}</span>
                          <span style={{ color: P.espresso, fontWeight: 500 }}>{item.name[lang]}</span>
                          <span style={{ color: `${P.brown}60` }}>×{oi.qty}</span>
                        </span>
                        <span style={{ fontWeight: 600, color: P.espresso }}>{item.price * oi.qty} SAR</span>
                      </div>
                    );
                  })}

                  {/* Tax row */}
                  <div style={{ borderTop: `1px dashed ${P.creamDark}`, paddingTop: 10, marginTop: 6, display: 'flex', justifyContent: 'space-between', fontSize: 12, color: `${P.brown}80`, marginBottom: 6 }}>
                    <span>VAT 15%</span><span>+{vat} SAR</span>
                  </div>

                  {/* Total */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 14, color: P.espresso }}>
                    <span>Total</span>
                    <span className={serif} style={{ fontSize: 16 }}>{grand} SAR</span>
                  </div>
                </div>

                {/* Repeat button */}
                <div style={{ padding: '0 20px 20px' }}>
                  <button
                    onClick={() => onRepeat(order.items)}
                    style={{ width: '100%', padding: '11px 16px', borderRadius: 12, border: `1.5px solid ${P.espresso}28`, background: 'transparent', fontSize: 13, fontWeight: 600, color: P.espresso, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, transition: 'all .25s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.background = P.espresso; e.currentTarget.style.color = P.cream; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = P.espresso; }}
                  >
                    <RotateCcw size={14} /> {t.repeatBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
