import {ImgHTMLAttributes} from 'react';

const PALETTES=[
  ['#f6b88f','#d96b68','#fbe3c6'],
  ['#a8c8e8','#647ea8','#f5d0c5'],
  ['#f0b3c2','#a96b88','#f9e0d9'],
  ['#9bc9b6','#497d74','#f4e3b2'],
  ['#e8c27a','#b87148','#f7e7ce'],
  ['#c4b2e0','#715a96','#f6d5e3']
];

export const ph=(s:string)=>{
  const h=s.split('').reduce((a,c)=>a*31+c.charCodeAt(0),7);
  const [c1,c2,c3]=PALETTES[Math.abs(h)%PALETTES.length];
  const cx=120+(Math.abs(h)%160),cy=130+(Math.abs(h>>3)%180);
  return 'data:image/svg+xml,'+encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">`+
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">`+
    `<stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient>`+
    `<radialGradient id="orb" cx="50%" cy="50%" r="50%">`+
    `<stop offset="0%" stop-color="${c3}" stop-opacity="0.85"/><stop offset="100%" stop-color="${c3}" stop-opacity="0"/></radialGradient></defs>`+
    `<rect width="400" height="500" fill="url(#bg)"/>`+
    `<circle cx="${cx}" cy="${cy}" r="180" fill="url(#orb)"/>`+
    `<circle cx="${400-cx}" cy="${500-cy}" r="130" fill="${c3}" opacity="0.22"/>`+
    `<path d="M0 395 Q120 335 240 375 T400 345 L400 500 L0 500 Z" fill="${c2}" opacity="0.34"/>`+
    `<path d="M26 42 V26 H42 M358 26 H374 V42 M26 458 V474 H42 M358 474 H374 V458" stroke="#ffffff" stroke-opacity="0.32" stroke-width="2" fill="none"/>`+
    `</svg>`
  );
};

export default function Img({src,...r}:ImgHTMLAttributes<HTMLImageElement>&{src:string}){
  return <img src={src} draggable={false} onError={e=>{const t=e.currentTarget;if(!t.dataset.f){t.dataset.f='1';t.src=ph(src)}}} {...r}/>;
}
