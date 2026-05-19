import { useState } from 'react';
import { X, Coffee, Plus, Minus, Check } from 'lucide-react';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';
import SlideToConfirm from './SlideToConfirm.jsx';

export default function ReceiptDrawer({ lang, cart, onClose, onUpdateQty, onClear }) {
  const t         = T[lang].cart;
  const tConf     = T[lang].confirmed;
  const isRTL     = lang === 'ar';
  const serif     = isRTL ? 'serif-ar' : 'serif-en';
  const [confirmed, setConfirmed] = useState(false);

  const subtotal  = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const vat       = Math.round(subtotal * 0.15);
  const total     = subtotal + vat;

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(() => { onClear(); setConfirmed(false); onClose(); }, 2800);
  };

  return (
    <>
      <div className="overlay" onClick={onClose} aria-hidden="true" />
      <div className="drawer" role="dialog" aria-modal="true" aria-label={t.title} dir={isRTL ? 'rtl' : 'ltr'}>

        {/* Header */}
        <div style={{ padding: '24px 24px 16px', borderBottom: `1px solid ${P.creamDark}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
          <div>
            <div className={serif} style={{ fontSize: 22, fontWeight: 700, color: P.espresso }}>{t.title}</div>
            <div style={{ fontSize: 12, color: P.sage }}>{cart.length} item{cart.length !== 1 ? 's' : ''}</div>
          </div>
          <button onClick={onClose} aria-label="Close cart" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: P.espresso, padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        {/* Confirmed state */}
        {confirmed ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, textAlign: 'center' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: `${P.sage}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, animation: 'scaleIn .4s ease' }}>
              <Check size={32} color={P.sage} />
            </div>
            <h3 className={serif} style={{ fontSize: 26, fontWeight: 700, marginBottom: 10, color: P.espresso }}>{tConf.title}</h3>
            <p style={{ fontSize: 14, color: `${P.brown}88`, lineHeight: 1.7 }}>{tConf.body}</p>
          </div>
        ) : (
          <>
            {/* Scrollable line items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 0' }}>
                  <Coffee size={40} color={P.creamDark} style={{ margin: '0 auto 14px', display: 'block' }} />
                  <p style={{ color: `${P.brown}66`, fontSize: 14, lineHeight: 1.7 }}>{t.empty}</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: 14, alignItems: 'center', paddingBottom: 16, marginBottom: 16, borderBottom: `1px solid ${P.creamDark}` }}>
                    <span style={{ fontSize: 28, flexShrink: 0 }}>{item.emoji}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: P.espresso, marginBottom: 2, lineHeight: 1.3 }}>{item.name[lang]}</div>
                      <div style={{ fontSize: 12, color: P.sage }}>{item.price} SAR each</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button onClick={() => onUpdateQty(item.id, -1)} style={{ width: 26, height: 26, borderRadius: '50%', border: `1px solid ${P.creamDark}`, background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={11} /></button>
                      <span style={{ fontSize: 14, fontWeight: 600, minWidth: 18, textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.id, 1)} style={{ width: 26, height: 26, borderRadius: '50%', border: `1px solid ${P.creamDark}`, background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={11} /></button>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: P.espresso, minWidth: 60, textAlign: isRTL ? 'left' : 'right' }}>{item.price * item.qty} SAR</div>
                  </div>
                ))
              )}
            </div>

            {/* Bill + slide to confirm */}
            {cart.length > 0 && (
              <div style={{ padding: '16px 24px 28px', borderTop: `1px solid ${P.creamDark}`, background: 'white', flexShrink: 0 }}>
                <div style={{ background: P.creamWarm, borderRadius: 12, padding: '14px 16px', marginBottom: 16 }}>
                  {[[t.subtotal, `${subtotal} SAR`], [t.vat, `+${vat} SAR`]].map(([label, val]) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: `${P.brown}88`, marginBottom: 7 }}>
                      <span>{label}</span><span>{val}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: `1px solid ${P.creamDark}`, paddingTop: 10, marginTop: 4, display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: P.espresso }}>{t.total}</span>
                    <span className={serif} style={{ fontSize: 18, fontWeight: 700, color: P.espresso }}>{total} SAR</span>
                  </div>
                </div>
                <SlideToConfirm label={t.slide} onConfirm={handleConfirm} isRTL={isRTL} />
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
