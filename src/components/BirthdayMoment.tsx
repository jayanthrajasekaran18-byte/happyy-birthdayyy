import { useEffect, useRef, useState } from 'react'; import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; import { config as c } from '../config/birthdayAssets';
gsap.registerPlugin(ScrollTrigger);

// Aligned to the 5 candle wicks in /images/backgrounds/birthday-cake.jpg
const WICKS = [
  { x: 37.2, y: 22.8 },
  { x: 43.4, y: 22.4 },
  { x: 49.8, y: 22.8 },
  { x: 56.2, y: 22.4 },
  { x: 62.6, y: 22.8 },
];

export default function BirthdayMoment(){
  const secRef=useRef<HTMLElement>(null);
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const [lit,setLit]=useState<boolean[]>([true,true,true,true,true]);
  const [smoke,setSmoke]=useState<boolean[]>([false,false,false,false,false]);
  const remaining=lit.filter(Boolean).length;
  const allOut=remaining===0;

  useEffect(()=>{
    if(!allOut)return;
    const cv=canvasRef.current;if(!cv)return;
    const ctx=cv.getContext('2d');if(!ctx)return;
    const rect=cv.getBoundingClientRect();
    cv.width=rect.width*devicePixelRatio;cv.height=rect.height*devicePixelRatio;
    ctx.scale(devicePixelRatio,devicePixelRatio);
    const cols=['#f59e0b','#fbbf24','#f472b6','#fde68a','#a7f3d0','#ffffff'];
    const parts=Array.from({length:95},()=>({
      x:rect.width/2+(Math.random()-.5)*140,
      y:rect.height*.45,
      vx:(Math.random()-.5)*9,
      vy:-Math.random()*9-3,
      w:5+Math.random()*6,
      h:4+Math.random()*5,
      rot:Math.random()*Math.PI*2,
      vr:(Math.random()-.5)*.2,
      c:cols[Math.floor(Math.random()*cols.length)],
      life:1
    }));
    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = false;
      for (const p of parts) {
        p.vy += 0.22; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.008;
        if (p.life > 0 && p.y < rect.height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      if (alive) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [allOut]);

  const blowCandle = (i: number) => {
    if (!lit[i]) return;
    setLit(prev => prev.map((v, idx) => idx === i ? false : v));
    setSmoke(prev => prev.map((v, idx) => idx === i ? true : v));
  };

  const blowAll = () => {
    WICKS.forEach((_, i) => {
      setTimeout(() => blowCandle(i), i * 110);
    });
  };

  const relight = () => {
    setLit([true, true, true, true, true]);
    setSmoke([false, false, false, false, false]);
  };

  return <section className="wish-sec" ref={secRef}>
    <canvas className="wish-confetti" ref={canvasRef} aria-hidden="true" />
    <div className="wish-glow" aria-hidden="true" />
    <div className="wish-head mono">02 / BIRTHDAY WISH · {remaining > 0 ? `${remaining} CANDLES LIT` : 'WISH UNLOCKED'}</div>

    <div className="wish-stage">
      <div className="wish-left">
        <h2>{c.birthdayWish.heading}</h2>
        <p className="wish-sub">{c.birthdayWish.sub}</p>

        <div className="cake-photo-wrap">
          <img className="cake-photo" src={c.birthdayWish.cakeImage} alt="Birthday Cake" draggable={false} />
          {!allOut && <div className="cake-ambient" aria-hidden="true" />}
          {WICKS.map((w, i) => <button key={i} type="button" className={'wick-btn' + (lit[i] ? ' is-lit' : '')}
            style={{ left: w.x + '%', top: w.y + '%' }} onClick={() => blowCandle(i)} aria-label={`Blow candle ${i + 1}`}>
            {lit[i] && <span className="css-flame"><i className="fl-halo" /><i className="fl-outer" /><i className="fl-core" /></span>}
            {!lit[i] && smoke[i] && <span className="css-smoke" />}
          </button>)}
        </div>

        <div className="wish-actions">
          {!allOut
            ? <button className="wish-btn mono" onClick={blowAll}>BLOW OUT ALL CANDLES ✨</button>
            : <button className="wish-btn secondary mono" onClick={relight}>RELIGHT CANDLES 🕯️</button>}
        </div>
      </div>

      <div className={'wish-card' + (allOut ? ' unlocked' : '')}>
        {!allOut ? <div className="wish-locked">
          <div className="lock-seal">✦</div>
          <span className="mono">SEALED BIRTHDAY LETTER</span>
          <p>Blow out all {remaining} remaining candle{remaining > 1 ? 's' : ''} to open your letter.</p>
        </div>
          : <div className="wish-letter">
            <span className="mono wish-tag">WISH GRANTED · FOR {c.name.toUpperCase()}</span>
            <h3>{c.birthdayWish.letterTitle}</h3>
            <p>{c.birthdayWish.letterBody}</p>
            <span className="wish-sign">{c.birthdayWish.letterSign}</span>
          </div>}
      </div>
    </div>
  </section>;
}
