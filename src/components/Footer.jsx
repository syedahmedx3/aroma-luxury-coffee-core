import { useState } from 'react';
import { Coffee, Check } from 'lucide-react';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';

export default function Footer({ lang }) {
  const t     = T[lang].footer;
  const isRTL = lang === 'ar';
  const serif = isRTL ? 'serif-ar' : 'serif-en';
  const [email, setEmail] = useState('');
  const [subbed, setSubbed] = useState(false);

  return (
    <footer style={{ background: P.espresso, color: P.cream, padding: '72px 32px 48px' }} dir={isRTL ? 'rtl' : 'ltr'}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 2fr', gap: 48, marginBottom: 56 }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: P.latte, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Coffee size={16} color={P.espresso} />
              </div>
              <div className={serif} style={{ fontSize: 20, fontWeight: 700 }}>{T[lang].brand}</div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.85, color: `${P.cream}60`, maxWidth: 230, marginBottom: 22 }}>{t.tagline}</p>
          </div>

          {/* Explore links */}
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: P.latte, marginBottom: 18 }}>{t.explore}</div>
            {t.links.map(l => (
              <a
                key={l} href="#"
                style={{ display: 'block', fontSize: 13, color: `${P.cream}60`, textDecoration: 'none', marginBottom: 10, transition: 'color .2s' }}
                onMouseEnter={e => { e.target.style.color = P.cream; }}
                onMouseLeave={e => { e.target.style.color = `${P.cream}60`; }}
              >{l}</a>
            ))}
          </div>

          {/* Hours */}
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: P.latte, marginBottom: 18 }}>{t.hours}</div>
            {t.days.map(([day, hrs]) => (
              <div key={day} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 11, color: `${P.cream}44` }}>{day}</div>
                <div style={{ fontSize: 13, color: `${P.cream}80` }}>{hrs}</div>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: P.latte, marginBottom: 18 }}>{t.newsletter.label}</div>
            <p style={{ fontSize: 13, color: `${P.cream}60`, lineHeight: 1.75, marginBottom: 18 }}>{t.newsletter.body}</p>
            {subbed ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: P.sage, fontSize: 14 }}>
                <Check size={16} /> {t.newsletter.success}
              </div>
            ) : (
              <div style={{ display: 'flex' }}>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={t.newsletter.placeholder}
                  aria-label={t.newsletter.label}
                  style={{ flex: 1, background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', borderRadius: '100px 0 0 100px', padding: '13px 18px', color: 'white', fontFamily: 'inherit', fontSize: 13, outline: 'none', minWidth: 0 }}
                />
                <button
                  onClick={() => email.includes('@') && setSubbed(true)}
                  style={{ background: P.sage, border: 'none', borderRadius: '0 100px 100px 0', padding: '13px 20px', color: 'white', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'background .2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = P.sageDark; }}
                  onMouseLeave={e => { e.currentTarget.style.background = P.sage; }}
                >{t.newsletter.btn}</button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: `1px solid ${P.cream}12`, paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: 12, color: `${P.cream}35` }}>{t.copy}</div>
          <div style={{ display: 'flex', gap: 24 }}>
            {t.legal.map(l => (
              <a
                key={l} href="#"
                style={{ fontSize: 12, color: `${P.cream}35`, textDecoration: 'none', transition: 'color .2s' }}
                onMouseEnter={e => { e.target.style.color = `${P.cream}70`; }}
                onMouseLeave={e => { e.target.style.color = `${P.cream}35`; }}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
