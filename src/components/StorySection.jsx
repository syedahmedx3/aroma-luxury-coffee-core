import { Leaf, Flame, Droplets } from 'lucide-react';
import { T } from '../lib/content.js';
import { P } from '../lib/palette.js';
import { useScrollVisible } from '../lib/useScrollVisible.js';

const ICONS  = [Leaf, Flame, Droplets];
const COLORS = [P.sage, P.gold, P.sageDark];

export default function StorySection({ lang }) {
  const t     = T[lang].story;
  const isRTL = lang === 'ar';
  const serif = isRTL ? 'serif-ar' : 'serif-en';
  const [ref, vis] = useScrollVisible();

  return (
    <section id="story" ref={ref} style={{ padding: '80px 32px', background: P.cream }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div className={`scroll-fade${vis ? ' visible' : ''}`} style={{ marginBottom: 40 }}>
          <div className="sec-label">{t.label}</div>
        </div>

        {/* Asymmetric Bento */}
        <div className="bento">

          {/* Large hero cell */}
          <div className={`bento-cell bento-a scroll-fade${vis ? ' visible' : ''}`}
            style={{ background: P.espresso, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minHeight: 380, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -60, [isRTL ? 'left' : 'right']: -60, width: 280, height: 280, borderRadius: '50%', border: `1px solid ${P.latte}20` }} />
            <div style={{ position: 'absolute', top: -20, [isRTL ? 'left' : 'right']: -20, width: 180, height: 180, borderRadius: '50%', border: `1px solid ${P.latte}14` }} />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: P.latte, marginBottom: 14 }}>{t.label}</div>
              <h2 className={serif} style={{ fontSize: 'clamp(28px,3.2vw,46px)', fontWeight: 700, lineHeight: 1.1, color: P.cream, marginBottom: 16 }}>
                {t.h2a}<br />
                <em style={{ fontStyle: 'italic', color: P.latte }}>{t.h2b}</em><br />
                {t.h2c}
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: `${P.cream}70`, maxWidth: 360 }}>{t.body}</p>
            </div>
          </div>

          {/* Stat: origins */}
          <div className={`bento-cell bento-b scroll-fade${vis ? ' visible' : ''} d2`}
            style={{ background: P.creamWarm, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <div className={serif} style={{ fontSize: 56, fontWeight: 700, color: P.latte, lineHeight: 1 }}>12+</div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: P.sage, marginTop: 8 }}>Single Origins</div>
          </div>

          {/* Stat: direct trade */}
          <div className={`bento-cell bento-c scroll-fade${vis ? ' visible' : ''} d3`}
            style={{ background: P.sageDark, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <div className={serif} style={{ fontSize: 56, fontWeight: 700, color: P.cream, lineHeight: 1 }}>100%</div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: P.sageLight, marginTop: 8 }}>Direct Trade</div>
          </div>

          {/* Process step cards */}
          {t.steps.map((step, i) => {
            const Icon      = ICONS[i];
            const areaClass = ['bento-d', 'bento-e', 'bento-f'][i];
            return (
              <div key={step.label} className={`bento-cell ${areaClass} scroll-fade${vis ? ' visible' : ''} d${i + 2}`} style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: 20, [isRTL ? 'left' : 'right']: 20, fontFamily: isRTL ? "'Amiri',serif" : "'Cormorant Garamond',serif", fontSize: 64, fontWeight: 700, color: P.creamDark, lineHeight: 1, userSelect: 'none' }}>
                  0{i + 1}
                </div>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${COLORS[i]}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon size={22} color={COLORS[i]} />
                </div>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: COLORS[i], marginBottom: 6 }}>{step.label}</div>
                <h3 className={serif} style={{ fontSize: 20, fontWeight: 700, color: P.espresso, marginBottom: 10, lineHeight: 1.2 }}>{step.title}</h3>
                <p style={{ fontSize: 13, lineHeight: 1.75, color: `${P.brown}88` }}>{step.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
