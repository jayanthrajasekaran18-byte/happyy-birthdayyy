import { PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react'; import gsap from 'gsap'; import { config as c } from '../config/birthdayAssets'; import Img from './Img';

const BUTTERFLIES = [
  { x: 12, y: 18, color: '#b7d6f5', accent: '#7ba9d9', scale: .95, rot: -12 },
  { x: 25, y: 34, color: '#f7c2cc', accent: '#e28fa0', scale: 1.08, rot: 14 },
  { x: 40, y: 20, color: '#fde2a6', accent: '#e2a854', scale: .88, rot: -18 },
  { x: 58, y: 26, color: '#bfe6d3', accent: '#7fc3a2', scale: .92, rot: 16 },
  { x: 72, y: 14, color: '#d8c5f2', accent: '#9c7ec9', scale: 1.05, rot: -10 },
  { x: 88, y: 28, color: '#f7d9aa', accent: '#e2a854', scale: .86, rot: 20 },
  { x: 18, y: 66, color: '#f9c8d9', accent: '#df7c9f', scale: 1.0, rot: 12 },
  { x: 36, y: 58, color: '#bfe6d3', accent: '#7fc3a2', scale: .84, rot: -22 },
  { x: 54, y: 72, color: '#b7d6f5', accent: '#7ba9d9', scale: 1.06, rot: 10 },
  { x: 68, y: 54, color: '#f7c2cc', accent: '#e28fa0', scale: .94, rot: -14 },
  { x: 84, y: 70, color: '#d8c5f2', accent: '#9c7ec9', scale: 1.0, rot: 18 },
  { x: 46, y: 86, color: '#fde2a6', accent: '#e2a854', scale: .9, rot: -8 },
];

function HeartPin({ idx }: { idx: number }) {
  const gid = `hg-${idx}`;
  return <span className="heart" aria-hidden="true">
    <svg viewBox="0 0 32 30" width="26" height="25">
      <defs>
        <radialGradient id={gid} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ff7a8a" />
          <stop offset="45%" stopColor="#e61c3d" />
          <stop offset="100%" stopColor="#9e0720" />
        </radialGradient>
      </defs>
      <path d="M16 27.5C16 27.5 2.5 18.6 2.5 9.2C2.5 4.8 5.9 1.5 10.1 1.5C12.7 1.5 14.9 2.9 16 4.9C17.1 2.9 19.3 1.5 21.9 1.5C26.1 1.5 29.5 4.8 29.5 9.2C29.5 18.6 16 27.5 16 27.5Z" fill={`url(#${gid})`} />
      <ellipse cx="10.2" cy="7.4" rx="2.6" ry="1.4" transform="rotate(-28 10.2 7.4)" fill="#ffffff88" />
    </svg>
  </span>;
}

export default function Polaroids() {
  const r = useRef<HTMLElement>(null);
  const bflyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [offsets, setOffsets] = useState<Record<number, { dx: number; dy: number }>>({});
  const [zMap, setZMap] = useState<Record<number, number>>({});
  const [active, setActive] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 760);
  const moved = Object.keys(offsets).length > 0;
  const topZ = useRef(20);
  const drag = useRef<{ i: number; sx: number; sy: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 760);
    addEventListener('resize', onResize);
    return () => removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.pol').forEach((e, i) => {
        gsap.to(e, { y: '-=10', rotation: '+=1.6', duration: 3 + i % 4 * .6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * .2 });
      });
      gsap.utils.toArray<HTMLElement>('.bfly').forEach((e, i) => {
        gsap.to(e, { x: (i % 2 ? 42 : -42), y: (i % 3 === 0 ? -28 : 24), rotation: (i % 2 ? 18 : -18), duration: 3.4 + (i % 5) * .7, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * .15 });
      });
    }, r); return () => ctx.revert()
  }, []);

  useEffect(() => {
    const onMove = (ev: PointerEvent) => {
      const d = drag.current; if (!d) return;
      setOffsets(o => ({ ...o, [d.i]: { dx: d.ox + (ev.clientX - d.sx), dy: d.oy + (ev.clientY - d.sy) } }));
    };
    const onUp = () => { if (drag.current) { drag.current = null; setActive(null); } };
    addEventListener('pointermove', onMove);
    addEventListener('pointerup', onUp);
    addEventListener('pointercancel', onUp);
    return () => { removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); removeEventListener('pointercancel', onUp); };
  }, []);

  const startDrag = (i: number, ev: ReactPointerEvent<HTMLDivElement>) => {
    ev.preventDefault();
    const cur = offsets[i] || { dx: 0, dy: 0 };
    topZ.current += 1;
    setZMap(z => ({ ...z, [i]: topZ.current }));
    setActive(i);
    drag.current = { i, sx: ev.clientX, sy: ev.clientY, ox: cur.dx, oy: cur.dy };
  };

  const swoopButterfly = (i: number) => {
    const el = bflyRefs.current[i]; if (!el) return;
    const dx = (Math.random() - .5) * 140, dy = (Math.random() - .5) * 100, rot = (Math.random() - .5) * 40;
    gsap.to(el, {
      x: dx, y: dy, rotation: rot, scale: 1.25, duration: .75, ease: 'power2.out',
      onComplete: () => { gsap.to(el, { scale: BUTTERFLIES[i].scale, duration: .5, ease: 'power2.inOut' }); }
    });
  };

  return <section className="polas" ref={r}>
    <div className="polas-bar">
      <span className="mono">01 / POLAROID BOARD · DRAG PHOTOS &amp; TAP BUTTERFLIES</span>
      {moved && <button className="polas-reset mono" onClick={() => { setOffsets({}); setZMap({}); }}>RESET LAYOUT</button>}
    </div>
    {BUTTERFLIES.map((b, i) => <div key={'b' + i} ref={el => { bflyRefs.current[i] = el }} className="bfly"
      onMouseEnter={() => swoopButterfly(i)} onTouchStart={() => swoopButterfly(i)} onClick={() => swoopButterfly(i)}
      style={{ left: (isMobile ? Math.min(Math.max(b.x, 6), 86) : b.x) + '%', top: b.y + '%', transform: `scale(${b.scale}) rotate(${b.rot}deg)` }}>
      <svg viewBox="0 0 64 52" width="46" height="38">
        <g className="wing-l"><path d="M31 26C22 8 4 6 3 18C2 27 14 31 31 27Z" fill={b.color} stroke={b.accent} strokeWidth="1.2" /><path d="M31 28C19 30 9 39 14 45C19 50 28 42 31 29Z" fill={b.color} stroke={b.accent} strokeWidth="1.2" /></g>
        <g className="wing-r"><path d="M33 26C42 8 60 6 61 18C62 27 50 31 33 27Z" fill={b.color} stroke={b.accent} strokeWidth="1.2" /><path d="M33 28C45 30 55 39 50 45C45 50 36 42 33 29Z" fill={b.color} stroke={b.accent} strokeWidth="1.2" /></g>
        <ellipse cx="32" cy="28" rx="1.6" ry="9" fill="#554" />
      </svg>
    </div>)}
    {c.polaroids.map((p, i) => {
      const off = offsets[i] || { dx: 0, dy: 0 };
      const isDrag = active === i;
      const px = isMobile ? Math.min(Math.max(p.x, 4), 63) : p.x;
      const py = isMobile ? Math.min(Math.max(p.y, 11), 70) : p.y;
      return <div className={'pw' + (isDrag ? ' dragging' : '')} key={i} onPointerDown={ev => startDrag(i, ev)}
        style={{ left: px + '%', top: py + '%', width: isMobile ? `min(${p.w}px,32vw)` : `min(${p.w}px,34vw)`, zIndex: zMap[i] ?? i + 1, transform: `translate3d(${off.dx}px,${off.dy}px,0)` }}>
        <div className="pol" style={{ transform: `rotate(${p.rot}deg)` }}>
          <HeartPin idx={i} /><Img src={p.src} style={{ objectPosition: p.crop }} />{p.caption && <em>{p.caption}</em>}
        </div>
      </div>;
    })}
  </section>;
}
