import {useEffect,useRef} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {config as c} from '../config/birthdayAssets';import Img from './Img';
gsap.registerPlugin(ScrollTrigger);

const CROPS=[
  '50% 34%','50% 18%','50% 18%',
  '50% 26%','50% 24%','50% 24%',
  '50% 18%','50% 22%','50% 18%'
];

export default function Gallery(){
  const r=useRef<HTMLElement>(null);
  const gridRef=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const ctx=gsap.context(()=>{
      if(gridRef.current){
        const getScale=()=>{
          const center=gridRef.current?.querySelector('.gi-center') as HTMLElement|null;
          if(!center||!center.offsetWidth||!center.offsetHeight)return 3.4;
          return Math.max(innerWidth/center.offsetWidth,innerHeight/center.offsetHeight)*1.04;
        };
        gsap.fromTo(gridRef.current,{scale:getScale},{scale:1,ease:'power1.inOut',
          scrollTrigger:{trigger:r.current,start:'top top',end:'32% top',scrub:true,invalidateOnRefresh:true}});
      }
      gsap.fromTo('.gal-kicker',{opacity:0,y:10},{opacity:1,y:0,ease:'none',
        scrollTrigger:{trigger:r.current,start:'26% top',end:'35% top',scrub:true}});
      gsap.utils.toArray<HTMLElement>('.col').forEach((col,ci)=>{
        gsap.fromTo(col,{y:0},{y:ci===1?10:-14,ease:'none',
          scrollTrigger:{trigger:r.current,start:'32% top',end:'bottom bottom',scrub:true}});
      });
    },r);
    return()=>ctx.revert();
  },[]);

  return <section className="gallery-sec" ref={r}>
    <div className="gallery-stick">
      <div className="gal-kicker mono">03 / CAPTURED MOMENTS</div>
      <div className="gallery" ref={gridRef}>
        {[0,1,2].map(col=><div className="col" key={col}>
          {c.gallery.filter((_,i)=>i%3===col).map((s,idx)=>{
            const origIdx=col+idx*3;
            const isCenter=col===1&&idx===1;
            return <div className={'gi'+(isCenter?' gi-center':'')} key={col+'-'+idx}>
              <Img src={s} style={{objectPosition:CROPS[origIdx]||'50% 22%'}}/>
            </div>;
          })}
        </div>)}
      </div>
    </div>
  </section>;
}
