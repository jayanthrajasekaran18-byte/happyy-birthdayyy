import {useEffect,useRef,useState} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {config as c} from '../config/birthdayAssets';import Img from './Img';

gsap.registerPlugin(ScrollTrigger);

type Pt={x:number;y:number;deg:number};
// 4 cubic Beziers matching the single counter-clockwise loop-the-loop ribbon, sampled by arc length for uniform spacing & speed.
const SEGS_DESKTOP:[number,number,number,number,number,number,number,number][]=[
  [-0.18,0.86, 0.08,0.88, 0.34,0.84, 0.48,0.72],
  [ 0.48,0.72, 0.61,0.58, 0.59,0.16, 0.46,0.16],
  [ 0.46,0.16, 0.33,0.16, 0.33,0.62, 0.48,0.74],
  [ 0.48,0.74, 0.62,0.84, 0.82,0.56, 1.18,0.20],
];
// Mobile portrait curve placed cleanly below the headline/intro so the loop is round and readable on phones
const SEGS_MOBILE:[number,number,number,number,number,number,number,number][]=[
  [-0.45,0.88, 0.02,0.89, 0.30,0.86, 0.50,0.78],
  [ 0.50,0.78, 0.78,0.70, 0.78,0.50, 0.50,0.50],
  [ 0.50,0.50, 0.22,0.50, 0.22,0.72, 0.50,0.79],
  [ 0.50,0.79, 0.76,0.84, 1.02,0.70, 1.45,0.54],
];

function buildLUT(W:number,H:number){
  const segs=W<760?SEGS_MOBILE:SEGS_DESKTOP;
  const pts:Pt[]=[],lens:number[]=[0],STEPS=140;
  let px=0,py=0,total=0;
  segs.forEach(([x0,y0,x1,y1,x2,y2,x3,y3],si)=>{
    for(let k=(si===0?0:1);k<=STEPS;k++){
      const t=k/STEPS,mt=1-t;
      const x=(mt*mt*mt*x0+3*mt*mt*t*x1+3*mt*t*t*x2+t*t*t*x3)*W;
      const y=(mt*mt*mt*y0+3*mt*mt*t*y1+3*mt*t*t*y2+t*t*t*y3)*H;
      const dx=3*mt*mt*(x1-x0)*W+6*mt*t*(x2-x1)*W+3*t*t*(x3-x2)*W;
      const dy=3*mt*mt*(y1-y0)*H+6*mt*t*(y2-y1)*H+3*t*t*(y3-y2)*H;
      const len=Math.hypot(dx,dy)||1;
      const deg=Math.atan2(dy/len,Math.abs(dx/len)*0.45+0.45)*180/Math.PI;
      if(pts.length){total+=Math.hypot(x-px,y-py);lens.push(total);}
      pts.push({x,y,deg});px=x;py=y;
    }
  });
  return{pts,lens,total};
}

function sampleAt(lut:ReturnType<typeof buildLUT>,s:number):Pt{
  const {pts,lens,total}=lut;
  const target=((s%total)+total)%total;
  let lo=0,hi=lens.length-1;
  while(lo<hi-1){const mid=(lo+hi)>>1;if(lens[mid]<=target)lo=mid;else hi=mid;}
  const span=lens[hi]-lens[lo]||1,f=(target-lens[lo])/span;
  const a=pts[lo],b=pts[hi];
  return{x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,deg:a.deg+(b.deg-a.deg)*f};
}

export default function Hero({ready}:{ready:boolean}){
  const all=[...c.heroCircle,...c.heroRibbon];
  const secRef=useRef<HTMLElement>(null);
  const els=useRef<(HTMLDivElement|null)[]>([]);
  const [color,setColor]=useState<Record<number,boolean>>({});
  const litCount=Object.keys(color).length;
  const reveal=(i:number)=>setColor(o=>(o[i]?o:{...o,[i]:true}));

  useEffect(()=>{
    let raf=0,last=performance.now(),dist=0;
    let w=innerWidth,h=innerHeight,lut=buildLUT(w,h);
    const loop=(now:number)=>{
      const dt=Math.min(0.05,(now-last)/1000);last=now;
      if(innerWidth!==w||innerHeight!==h){w=innerWidth;h=innerHeight;lut=buildLUT(w,h);}
      const speed=72*Math.max(0.65,Math.min(w,1440)/1440);
      dist=(dist+dt*speed)%lut.total;
      const step=lut.total/all.length;
      for(let i=0;i<all.length;i++){
        const e=els.current[i];if(!e)continue;
        const p=sampleAt(lut,i*step+dist);
        const tilt=p.deg+((i%3)-1)*3;
        e.style.transform=`translate3d(${p.x}px,${p.y}px,0) translate(-50%,-50%) rotate(${tilt}deg)`;
        e.style.opacity=(p.x>-110&&p.x<w+110)?'1':'0';
      }
      raf=requestAnimationFrame(loop);
    };
    raf=requestAnimationFrame(loop);
    return()=>cancelAnimationFrame(raf);
  },[]);

  useEffect(()=>{
    if(!ready)return;
    const ctx=gsap.context(()=>{
      gsap.set('.hero-copy,.hero-foot',{opacity:1});
      gsap.from('.h-line',{y:46,opacity:0,duration:.9,stagger:.1,ease:'power3.out'});
      gsap.from('.hero .rule',{scaleX:0,transformOrigin:'left',duration:.8,delay:.3,ease:'power2.out'});
      gsap.from('.hero p, .hero-foot',{y:16,opacity:0,duration:.8,delay:.4,stagger:.08,ease:'power2.out'});
    },secRef);
    return()=>ctx.revert();
  },[ready]);

  return <section className={'hero'+(ready?' is-ready':' is-waiting')} ref={secRef}>
    <div className="hero-photo-bg" style={{backgroundImage:`url(${c.heroBackground})`}} aria-hidden="true"/>
    <div className="hero-wash" aria-hidden="true"/>
    <div className="hero-glow hero-glow-a" aria-hidden="true"/>
    <div className="hero-glow hero-glow-b" aria-hidden="true"/>
    <div className="hero-top">
      <span className="hero-badge mono">
        <i className="dot"/> {!c.heroStartsBW?'MEMORIES IN MOTION':litCount>0?`${litCount} / ${all.length} LIT`:'TOUCH PHOTOS TO COLOR'}
      </span>
    </div>
    <div className="hero-copy">
      <h1>
        <span className="h-mask"><span className="h-line light">Happy</span></span>
        <span className="h-mask"><b className="h-line">Birthday</b></span>
        <span className="h-mask"><b className="h-line or">{c.name}</b></span>
      </h1>
      <i className="rule"/>
      <p>{c.intro}</p>
    </div>
    <div className="orbit">{all.map((s,i)=>{
      const isLit=!!color[i]||!c.heroStartsBW;
      return <div key={i} ref={el=>{els.current[i]=el}} className={'ph'+(color[i]?' lit':'')}
        onMouseEnter={()=>reveal(i)} onTouchStart={()=>reveal(i)} onClick={()=>reveal(i)}>
        <Img src={s} className={isLit?'color':'bw'}/>
      </div>;
    })}</div>
    <div className="hero-foot">
      <span className="scroll-cue mono"><i/>SCROLL TO EXPLORE</span>
      <small className="mono made">MADE FOR YOU</small>
    </div>
  </section>;
}
