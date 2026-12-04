import {useEffect,useRef,useState} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Opening from './components/Opening';import Hero from './components/Hero';import Polaroids from './components/Polaroids';
import BirthdayMoment from './components/BirthdayMoment';import Gallery from './components/Gallery';import Finale from './components/Finale';

gsap.registerPlugin(ScrollTrigger);

export default function App(){
  const [done,setDone]=useState(false);
  const [runKey,setRunKey]=useState(0);
  const progRef=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    if(!done)return;
    const id=requestAnimationFrame(()=>ScrollTrigger.refresh());
    const ctx=gsap.context(()=>{
      if(progRef.current){
        gsap.fromTo(progRef.current,{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true}});
      }
    });
    return()=>{cancelAnimationFrame(id);ctx.revert()};
  },[done]);

  const replay=()=>{
    window.scrollTo({top:0,behavior:'instant' as ScrollBehavior});
    setDone(false);
    setRunKey(k=>k+1);
  };

  return <>
    <div className="grain" aria-hidden="true"/>
    {done&&<div className="scroll-prog" ref={progRef} aria-hidden="true"/>}
    {!done?<Opening key={runKey} onDone={()=>setDone(true)}/>:<main>
      <Hero ready={done}/>
      <Polaroids/>
      <BirthdayMoment/>
      <Gallery/>
      <Finale onReplay={replay}/>
    </main>}
  </>;
}
