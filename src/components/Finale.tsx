import {config as c} from '../config/birthdayAssets';

const SPARKS=Array.from({length:16},(_,i)=>({
  x:(i*43+13)%100,y:(i*29+19)%100,s:4+(i%3)*3,d:3+(i%4)*.9
}));

export default function Finale({onReplay}:{onReplay?:()=>void}){
  const f=c.finale;
  return <section className="finale">
    <div className="stick">
      <div className="f-glow" aria-hidden="true"/>
      <div className="f-motes" aria-hidden="true">{SPARKS.map((m,i)=><i key={i} style={{left:m.x+'%',top:m.y+'%',width:m.s,height:m.s,animationDuration:m.d+'s'}}/>)}</div>
      <div className="ftxt">
        <div className="top">♥ <span>{f.top}</span> ♥</div>
        <h2>{f.title}</h2>
        <div className="orn"><i/><b>◆</b><i/></div>
        <div className="f-letter">
          <p>{f.message}</p>
          {f.sign&&<span className="f-sign">{f.sign}</span>}
        </div>
        {onReplay&&<button className="replay-btn mono" onClick={onReplay}>REPLAY CELEBRATION ↻</button>}
      </div>
    </div>
  </section>;
}
