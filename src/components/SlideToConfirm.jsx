import { useState, useRef, useCallback } from 'react';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { P } from '../lib/palette.js';

export default function SlideToConfirm({ label, onConfirm, isRTL }) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const trackRef  = useRef(null);
  const dragging  = useRef(false);

  const calc = useCallback((clientX) => {
    if (!trackRef.current) return;
    const rect   = trackRef.current.getBoundingClientRect();
    const thumbW = 48;
    const pad    = 4;
    const max    = rect.width - thumbW - pad * 2;
    const raw    = isRTL
      ? (rect.right - clientX - thumbW / 2)
      : (clientX - rect.left  - thumbW / 2);
    const p = Math.max(0, Math.min(100, (raw / max) * 100));
    setPct(p);
    if (p >= 88) {
      dragging.current = false;
      setDone(true);
      onConfirm();
    }
  }, [isRTL, onConfirm]);

  const onStart = (cx) => { dragging.current = true; calc(cx); };
  const onMove  = (cx) => { if (dragging.current) calc(cx); };
  const onEnd   = ()   => { if (!done && dragging.current) { dragging.current = false; setPct(0); } };

  const thumbPos = {
    position: 'absolute',
    top: 4,
    [isRTL ? 'right' : 'left']: `calc(${pct}% * (100% - 56px) / 100 + 4px)`,
    transition: done ? 'all .4s ease' : undefined,
  };

  return (
    <div
      ref={trackRef}
      className="slide-track"
      onMouseDown={e  => onStart(e.clientX)}
      onMouseMove={e  => onMove(e.clientX)}
      onMouseUp={onEnd}
      onMouseLeave={onEnd}
      onTouchStart={e => onStart(e.touches[0].clientX)}
      onTouchMove={e  => onMove(e.touches[0].clientX)}
      onTouchEnd={onEnd}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      aria-label={label}
    >
      <div className="slide-fill" style={{ width: `${pct}%` }} />

      <span className="slide-label" style={{ opacity: done ? 0 : 1 - pct / 60 }}>
        {!isRTL && <ChevronRight size={14} style={{ marginRight: 4 }} />}
        {label}
        {isRTL  && <ChevronLeft  size={14} style={{ marginLeft:  4 }} />}
      </span>

      <div className="slide-thumb" style={thumbPos}>
        {done
          ? <Check       size={18} color={P.cream} />
          : isRTL
            ? <ChevronLeft  size={18} color={P.latte} />
            : <ChevronRight size={18} color={P.latte} />
        }
      </div>
    </div>
  );
}
