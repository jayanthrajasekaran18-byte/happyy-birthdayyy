import {CSSProperties,useRef,useState} from 'react';import gsap from 'gsap';import {config as c} from '../config/birthdayAssets';

const MOTES=Array.from({length:18},(_,i)=>({
  x:(i*47+13)%100,y:(i*31+9)%100,s:4+(i%3)*2,d:2.8+(i%5)*.6
}));

let notified=false;
function notifyOpen(buttonLabel:string,noClicks:number){
  if(notified)return;
  notified=true;
  const ej=c.emailjs;
  if(!ej?.serviceId||!ej?.templateId||!ej?.publicKey)return;
  const isMobile=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  fetch('https://api.emailjs.com/api/v1.0/email/send',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    keepalive:true,
    body:JSON.stringify({
      service_id:ej.serviceId,
      template_id:ej.templateId,
      user_id:ej.publicKey,
      template_params:{
        title:'Vanathi opened your Birthday Website! 🎉',
        name:'Vanathiii Birthday Site',
        action:`Clicked "${buttonLabel}"`,
        message:'She opened the birthday surprise website and entered your message!',
        no_clicks:String(noClicks),
        time:new Date().toLocaleString(),
        device:isMobile?'Mobile / Phone':'Laptop / Desktop'
      }
    })
  }).catch(()=>{});
}

export default function Opening({onDone}:{onDone:()=>void}){
  const [noCount,setNoCount]=useState(0);
  const [closing,setClosing]=useState(false);
  const catRef=useRef<HTMLImageElement>(null);
  const wrapRef=useRef<HTMLDivElement>(null);

  const o=c.opening;
  const maxNo=o.noSteps.length;
  const readyOpen=noCount>=maxNo;

  const enterSite=(label:string)=>{
    if(closing)return;
    setClosing(true);
    notifyOpen(label,noCount);
    gsap.to(wrapRef.current,{autoAlpha:0,scale:1.04,duration:.55,ease:'power2.inOut',onComplete:onDone});
  };

  const handleNo=()=>{
    if(readyOpen){enterSite(o.openLabel);return;}
    setNoCount(n=>n+1);
    if(catRef.current){
      gsap.fromTo(catRef.current,{rotation:-6,scale:.95},{rotation:0,scale:1.05,duration:.35,ease:'back.out(2)',
        onComplete:()=>{if(catRef.current)gsap.to(catRef.current,{scale:1,duration:.2});}});
    }
  };

  const reaction=o.reactions[Math.min(noCount,o.reactions.length-1)];

  return <div className="opening" ref={wrapRef}>
    <div className="op-aurora op-a1" aria-hidden="true"/>
    <div className="op-aurora op-a2" aria-hidden="true"/>
    <div className="op-motes" aria-hidden="true">{MOTES.map((m,i)=><i key={i} style={{left:m.x+'%',top:m.y+'%',width:m.s,height:m.s,animationDuration:m.d+'s'}}/>)}</div>

    <div className="op-card">
      <div className="op-sticker-wrap">
        <img ref={catRef} className="op-cat" src={o.catSticker} alt="Cute cat with pink ribbon" draggable={false}/>
      </div>
      <span className="op-reaction mono">{reaction}</span>
      <h1 className="op-question">{o.question}</h1>

      <div className="op-btns">
        {!readyOpen&&<button type="button" className="op-btn op-yes" onClick={()=>enterSite(o.yesLabel)}>{o.yesLabel}</button>}
        <button
          type="button"
          className={'op-btn '+(readyOpen?'op-open':'op-no')}
          style={{'--step':readyOpen?1:noCount} as CSSProperties}
          onClick={handleNo}
        >
          {readyOpen?o.openLabel:o.noSteps[noCount]}
        </button>
      </div>
    </div>
  </div>;
}
