import { P } from '../lib/palette.js';

const css = `
/* ── Keyframes ── */
@keyframes fadeUp    { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
@keyframes fadeIn    { from { opacity:0; } to { opacity:1; } }
@keyframes scaleIn   { from { opacity:0; transform:scale(.94); } to { opacity:1; transform:scale(1); } }
@keyframes pulse     { 0%,100%{ opacity:1; transform:scale(1); } 50%{ opacity:.5; transform:scale(.88); } }
@keyframes float     { 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-9px); } }
@keyframes slideInR  { from { transform:translateX(110%); } to { transform:translateX(0); } }
@keyframes slideInL  { from { transform:translateX(-110%); } to { transform:translateX(0); } }
@keyframes checkPop  { 0%{ transform:scale(0); } 60%{ transform:scale(1.3); } 100%{ transform:scale(1); } }
@keyframes gradShift { 0%,100%{ background-position:0% 50%; } 50%{ background-position:100% 50%; } }
@keyframes barSlide  { from { transform:scaleX(0); } to { transform:scaleX(1); } }

/* ── Utility animation classes ── */
.a-fade-up  { animation: fadeUp .65s cubic-bezier(.25,.46,.45,.94) both; }
.a-scale-in { animation: scaleIn .4s cubic-bezier(.25,.46,.45,.94) both; }
.a-float    { animation: float 4s ease-in-out infinite; }

.d1 { animation-delay:.10s; }
.d2 { animation-delay:.20s; }
.d3 { animation-delay:.30s; }
.d4 { animation-delay:.40s; }
.d5 { animation-delay:.50s; }
.d6 { animation-delay:.60s; }

/* ── Typography helpers ── */
.serif-en { font-family:'Cormorant Garamond',Georgia,serif !important; }
.serif-ar { font-family:'Amiri',Georgia,serif !important; }

/* ── Gold gradient text ── */
.gold-text {
  background: linear-gradient(135deg, ${P.latte}, ${P.gold}, ${P.latte});
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradShift 4s ease infinite;
}

/* ── Glass nav ── */
.glass-nav {
  background: rgba(253,251,247,.84);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border-bottom: 1px solid ${P.latte}28;
}

/* ── Buttons ── */
.btn-dark {
  display:inline-flex; align-items:center; gap:8px;
  background:${P.espresso}; color:${P.cream};
  border:none; padding:14px 28px; border-radius:100px;
  font-family:inherit; font-size:14px; font-weight:500; letter-spacing:.04em;
  cursor:pointer; text-decoration:none;
  transition: all .3s cubic-bezier(.25,.46,.45,.94);
  will-change:transform;
}
.btn-dark:hover { background:${P.brown}; transform:scale(1.03); }

.btn-outline {
  display:inline-flex; align-items:center; gap:8px;
  background:transparent; color:${P.espresso};
  border:1.5px solid ${P.espresso}44; padding:13px 28px; border-radius:100px;
  font-family:inherit; font-size:14px; font-weight:500; letter-spacing:.04em;
  cursor:pointer; text-decoration:none;
  transition: all .3s ease;
}
.btn-outline:hover { border-color:${P.espresso}; background:${P.espresso}08; }

/* ── Language switcher ── */
.lang-switch { display:flex; background:${P.creamDark}; border-radius:100px; padding:3px; border:none; }
.lang-pill {
  padding:6px 14px; border-radius:100px;
  font-size:12px; font-weight:600; letter-spacing:.08em;
  color:${P.brown}88; background:transparent; border:none;
  cursor:pointer; font-family:inherit;
  transition: all .28s ease;
}
.lang-pill.active { background:${P.espresso}; color:${P.cream}; }

/* ── Section label ── */
.sec-label {
  font-size:11px; font-weight:600; letter-spacing:.18em; text-transform:uppercase;
  color:${P.sage}; margin-bottom:16px;
  display:flex; align-items:center; gap:10px;
}
.sec-label::after { content:''; display:block; width:28px; height:1px; background:${P.sage}; }
[dir="rtl"] .sec-label::after { order:-1; }

/* ── Tags ── */
.tag { display:inline-flex; align-items:center; gap:3px; padding:3px 9px; border-radius:100px; font-size:10px; font-weight:600; letter-spacing:.07em; text-transform:uppercase; }
.tag-vegan { background:${P.sageLight}44; color:${P.sageDark}; }
.tag-gf    { background:${P.latte}30;    color:${P.brown};    }
.tag-veg   { background:${P.sageLight}30; color:${P.sageDark}; }

/* ── Carousel ── */
.carousel-track {
  display:flex; gap:16px; padding:4px 0 16px;
  overflow-x:auto; scroll-snap-type:x mandatory;
  -webkit-overflow-scrolling:touch; scrollbar-width:none;
}
.carousel-track::-webkit-scrollbar { display:none; }
.carousel-card {
  flex:0 0 240px; scroll-snap-align:start;
  background:white; border-radius:20px;
  border:1px solid ${P.creamDark}; padding:22px 20px;
  cursor:pointer; position:relative; overflow:hidden;
  transition: all .35s cubic-bezier(.25,.46,.45,.94);
  will-change:transform;
}
.carousel-card::after {
  content:''; position:absolute; inset:0; border-radius:20px;
  background:linear-gradient(135deg,${P.latte}00,${P.latte}14);
  opacity:0; transition:opacity .3s ease;
}
.carousel-card:hover { transform:translateY(-5px); box-shadow:0 20px 48px ${P.espresso}1A; }
.carousel-card:hover::after { opacity:1; }

/* ── Menu card ── */
.menu-card {
  background:white; border-radius:18px;
  border:1px solid ${P.creamDark}; padding:22px;
  position:relative; overflow:hidden;
  transition: all .35s cubic-bezier(.25,.46,.45,.94);
  will-change:transform;
}
.menu-card::before {
  content:''; position:absolute; top:0; left:0; right:0; height:3px;
  background:linear-gradient(90deg,${P.latte},${P.sage});
  transform:scaleX(0); transform-origin:left;
  transition:transform .4s ease;
}
[dir="rtl"] .menu-card::before { transform-origin:right; }
.menu-card:hover::before { transform:scaleX(1); }
.menu-card:hover {
  border-color:${P.latte}60;
  box-shadow: 0 0 0 1px ${P.latte}20, 0 16px 48px ${P.espresso}12;
  transform:translateY(-3px);
}
.glass-card-overlay {
  position:absolute; inset:0; border-radius:18px;
  background:linear-gradient(135deg,rgba(255,255,255,.6),rgba(255,255,255,0));
  opacity:0; transition:opacity .3s ease; pointer-events:none;
}
.menu-card:hover .glass-card-overlay { opacity:1; }

/* ── Add button ── */
.add-btn {
  width:36px; height:36px; border-radius:50%;
  border:none; background:${P.espresso}; color:white;
  cursor:pointer; display:flex; align-items:center; justify-content:center;
  transition:all .28s ease; will-change:transform; flex-shrink:0;
}
.add-btn.added { background:${P.sage}; }
.add-btn.added svg { animation:checkPop .35s cubic-bezier(.25,.46,.45,.94); }
.add-btn:hover { transform:scale(1.1); }

/* ── Sticky category tabs ── */
.cat-tabs {
  position:sticky; top:64px; z-index:30;
  background:rgba(245,239,230,.94);
  backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
  padding:12px 0; border-bottom:1px solid ${P.creamDark};
  display:flex; gap:6px; overflow-x:auto; scrollbar-width:none;
}
.cat-tabs::-webkit-scrollbar { display:none; }
.cat-tab {
  padding:9px 20px; border-radius:100px;
  border:1.5px solid transparent; background:transparent;
  font-family:inherit; font-size:13px; font-weight:500;
  cursor:pointer; color:${P.brown}99; white-space:nowrap;
  transition:all .22s ease;
}
.cat-tab:hover { color:${P.espresso}; border-color:${P.creamDark}; }
.cat-tab.active { background:${P.espresso}; color:${P.cream}; border-color:${P.espresso}; }

/* ── Category in-page heading ── */
.cat-heading {
  font-size:13px; font-weight:600; letter-spacing:.12em; text-transform:uppercase;
  color:${P.brown}88; padding:20px 0 12px;
  border-bottom:1px solid ${P.creamDark}; margin-bottom:16px;
  position:sticky; top:116px; z-index:20;
  background:rgba(245,239,230,.95); backdrop-filter:blur(10px);
  transition:color .3s ease;
}
.cat-heading.in-view { color:${P.espresso}; }

/* ── Scroll-reveal ── */
.scroll-fade { opacity:0; transform:translateY(22px); transition:opacity .7s ease, transform .7s cubic-bezier(.25,.46,.45,.94); }
.scroll-fade.visible { opacity:1; transform:translateY(0); }

/* ── Overlay ── */
.overlay { position:fixed; inset:0; background:${P.espresso}55; z-index:90; animation:fadeIn .25s ease; }

/* ── Receipt drawer ── */
.drawer {
  position:fixed; top:0; bottom:0; right:0;
  width:min(420px,95vw); background:${P.cream};
  z-index:91; display:flex; flex-direction:column; overflow:hidden;
  box-shadow:-24px 0 64px ${P.espresso}22;
  animation:slideInR .35s cubic-bezier(.25,.46,.45,.94);
}
[dir="rtl"] .drawer { left:0; right:auto; animation:slideInL .35s cubic-bezier(.25,.46,.45,.94); }

/* ── Slide-to-confirm ── */
.slide-track {
  position:relative; height:56px;
  background:${P.creamDark}; border-radius:100px;
  overflow:hidden; user-select:none; cursor:ew-resize;
}
.slide-fill {
  position:absolute; inset:0;
  background:linear-gradient(90deg,${P.sage}40,${P.sage}20);
  border-radius:100px;
}
.slide-thumb {
  position:absolute; top:4px; width:48px; height:48px; border-radius:50%;
  background:${P.espresso}; display:flex; align-items:center; justify-content:center;
  box-shadow:0 4px 16px ${P.espresso}44; cursor:grab; will-change:left,right;
}
.slide-thumb:active { cursor:grabbing; }
.slide-label {
  position:absolute; inset:0;
  display:flex; align-items:center; justify-content:center;
  font-size:13px; font-weight:600; letter-spacing:.06em;
  color:${P.brown}88; pointer-events:none; user-select:none;
}

/* ── Digital receipt card ── */
.receipt-card {
  background:white; border-radius:16px;
  border:1px solid ${P.creamDark}; overflow:hidden;
  transition:all .3s ease;
}
.receipt-card:hover { box-shadow:0 8px 28px ${P.espresso}10; border-color:${P.latte}60; }
.receipt-header {
  background:${P.espresso}; padding:16px 20px;
  display:flex; justify-content:space-between; align-items:center;
}
.receipt-perfs { display:flex; gap:6px; padding:14px 20px; border-bottom:1px dashed ${P.creamDark}; }
.receipt-perf  { width:16px; height:16px; border-radius:50%; background:${P.creamWarm}; margin-top:-24px; flex-shrink:0; }

/* ── Status dots ── */
.status-dot  { width:8px; height:8px; border-radius:50%; display:inline-block; margin-inline-end:6px; }
.s-open   { background:#5A9A6A; animation:pulse 2s infinite; }
.s-busy   { background:#E8904A; animation:pulse 2s infinite; }
.s-closed { background:#9A8A7A; }

/* ── Search overlay ── */
.search-overlay {
  position:fixed; inset:0; z-index:95;
  background:rgba(18,12,8,.9); backdrop-filter:blur(12px);
  animation:fadeIn .2s ease;
  display:flex; flex-direction:column; align-items:center; padding:80px 24px 24px;
}
.search-input {
  width:100%; max-width:600px; padding:18px 24px 18px 52px;
  font-size:18px; background:white; border:none; border-radius:16px; outline:none;
  font-family:inherit; color:${P.espresso};
  box-shadow:0 24px 64px ${P.espresso}44; margin-bottom:24px;
}
[dir="rtl"] .search-input { padding:18px 52px 18px 24px; }

/* ── Bottom nav ── */
.bottom-nav {
  position:fixed; bottom:16px; left:50%; transform:translateX(-50%);
  background:${P.espresso}; border-radius:100px;
  padding:10px 8px; z-index:80;
  box-shadow:0 12px 40px ${P.espresso}44;
  display:flex; align-items:center; gap:2px;
  min-width:280px; justify-content:space-around;
}
.bnav-btn {
  display:flex; flex-direction:column; align-items:center; gap:4px;
  padding:8px 18px; border-radius:100px; border:none; background:transparent;
  color:${P.cream}60; cursor:pointer; font-family:inherit;
  font-size:10px; font-weight:500; letter-spacing:.04em; min-width:56px;
  transition:all .22s ease;
}
.bnav-btn:hover, .bnav-btn.active { background:rgba(255,255,255,.12); color:${P.cream}; }
.bnav-btn.active { color:${P.latte}; }

/* ── Bento grid ── */
.bento { display:grid; grid-template-columns:repeat(12,1fr); gap:16px; }
.bento-a { grid-column:1/8;  grid-row:1/3; }
.bento-b { grid-column:8/13; grid-row:1/2; }
.bento-c { grid-column:8/13; grid-row:2/3; }
.bento-d { grid-column:1/5;  grid-row:3/4; }
.bento-e { grid-column:5/9;  grid-row:3/4; }
.bento-f { grid-column:9/13; grid-row:3/4; }
.bento-cell {
  border-radius:20px; padding:32px;
  border:1px solid ${P.creamDark}; background:white; overflow:hidden;
  transition:all .35s ease;
}
.bento-cell:hover { box-shadow:0 16px 48px ${P.espresso}12; transform:translateY(-3px); }

@media (max-width: 900px) {
  .bento { grid-template-columns:1fr 1fr; }
  .bento-a,.bento-b,.bento-c,.bento-d,.bento-e,.bento-f { grid-column:auto; grid-row:auto; }
}
@media (max-width: 600px) {
  .bento { grid-template-columns:1fr; }
}
`;

export default function GlobalStyles() {
  return <style>{css}</style>;
}
