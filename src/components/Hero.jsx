import { Award, ArrowRight, MapPin, Star } from 'lucide-react';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';

export default function Hero({ lang, onExploreMenu }) {
  const t     = T[lang].hero;
  const isRTL = lang === 'ar';
  const serif = isRTL ? 'serif-ar' : 'serif-en';

  return (
    <section id="hero" style={{ minHeight: '100vh', background: P.espresso, position: 'relative', overflow: 'hidden', display: 'flex' }}>

      {/* Background gradients */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: `radial-gradient(ellipse 75% 60% at ${isRTL ? '30%' : '70%'} 50%, ${P.brown}55, transparent 65%), radial-gradient(ellipse 40% 35% at ${isRTL ? '80%' : '20%'} 80%, ${P.latte}16, transparent 55%)` }} />

      {/* Grain texture */}
      <div style={{ position: 'absolute', inset: 0, opacity: .04, pointerEvents: 'none', backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: '200px' }} />

      {/* Left text panel */}
      <div style={{ flex: '0 0 58%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '120px 64px 80px', position: 'relative', zIndex: 2 }}>

        <div className="a-fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `${P.latte}18`, border: `1px solid ${P.latte}35`, borderRadius: 100, padding: '8px 16px', marginBottom: 40, width: 'fit-content' }}>
          <Award size={13} color={P.latte} />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: P.latte }}>{t.badge}</span>
        </div>

        <h1 className={`a-fade-up d1 ${serif}`} style={{ fontSize: 'clamp(52px,6.5vw,88px)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-.02em', color: P.cream, marginBottom: 28 }}>
          {t.h1a}<br />
          <em className="gold-text" style={{ fontStyle: 'italic' }}>{t.h1b}</em><br />
          <span style={{ color: P.sageLight, fontSize: '.62em' }}>{t.h1c}</span>
        </h1>

        <p className="a-fade-up d2" style={{ fontSize: 15.5, lineHeight: 1.8, color: `${P.cream}80`, maxWidth: 420, marginBottom: 40 }}>{t.body}</p>

        <div className="a-fade-up d3" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn-dark" style={{ background: P.cream, color: P.espresso }} onClick={onExploreMenu}>
            {t.cta1} <ArrowRight size={15} />
          </button>
          <a href="#locations" className="btn-outline" style={{ color: P.cream, borderColor: `${P.cream}35` }}>
            <MapPin size={15} /> {t.cta2}
          </a>
        </div>

        {/* Stats */}
        <div className="a-fade-up d5" style={{ display: 'flex', gap: 36, marginTop: 52, paddingTop: 28, borderTop: `1px solid ${P.cream}14` }}>
          {t.stats.map(([n, l]) => (
            <div key={l}>
              <div className={serif} style={{ fontSize: 28, fontWeight: 700, color: P.latte, lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: 10, color: `${P.cream}50`, fontWeight: 500, letterSpacing: '.1em', textTransform: 'uppercase', marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right decorative panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div style={{ width: 340, height: 340, borderRadius: '50%', background: `radial-gradient(ellipse at 35% 35%, ${P.latte}40, ${P.brown}60 50%, ${P.espresso})`, border: `1px solid ${P.latte}22`, position: 'relative', overflow: 'hidden' }}>
          {[.7, .5, .3].map((s, i) => (
            <div key={i} style={{ position: 'absolute', inset: `${(1 - s) * 50}%`, borderRadius: '50%', border: `1px solid ${P.latte}${['22', '18', '10'][i]}` }} />
          ))}
          <div className={serif} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110, opacity: .1, color: P.cream, fontWeight: 700 }}>☕</div>
        </div>

        {/* Floating badge — roast */}
        <div className="a-float" style={{ position: 'absolute', top: '22%', [isRTL ? 'right' : 'left']: '6%', background: 'rgba(253,251,247,.08)', backdropFilter: 'blur(12px)', border: `1px solid ${P.cream}18`, borderRadius: 14, padding: '13px 17px' }}>
          <div style={{ fontSize: 10, color: `${P.cream}55`, fontWeight: 500, letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 4 }}>Today</div>
          <div style={{ fontSize: 14, color: P.cream, fontWeight: 500 }}>Ethiopian Yirgacheffe</div>
          <div style={{ fontSize: 11, color: P.latte, marginTop: 2 }}>Washed · Light</div>
        </div>

        {/* Floating badge — rating */}
        <div className="a-float d3" style={{ position: 'absolute', bottom: '26%', [isRTL ? 'left' : 'right']: '5%', background: 'rgba(253,251,247,.08)', backdropFilter: 'blur(12px)', border: `1px solid ${P.cream}18`, borderRadius: 14, padding: '13px 17px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
            <Star size={13} color={P.latte} fill={P.latte} />
            <span style={{ fontSize: 16, fontWeight: 700, color: P.cream }}>4.9</span>
          </div>
          <div style={{ fontSize: 11, color: `${P.cream}55` }}>Freshly Brewed Locally</div>
        </div>
      </div>
    </section>
  );
}
