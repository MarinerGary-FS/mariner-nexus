"use client";

import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {MarkClip} from "@/components/motion/MarkClip";
import {worlds} from "@/components/work/RangeMoment";
import {recordOffers} from "@/lib/record-offers";
import {NexusExperience} from "@/components/nexus/NexusExperience";
import {Container} from "@/components/foundation/Container";

const stages=[
 ["Strategy","What should change?","Start with the decision a visitor needs to make. For a coach, that might be whether to watch a player’s film."],
 ["Experience","What should they see first?","Put the film within reach. Let the coach move from a highlight to a full game without losing the player’s profile."],
 ["Systems","What happens next?","Connect the profile, schedule and contact path so the next conversation starts with the right player."],
 ["Intelligence","What can they trust?","Keep each claim connected to its source so a coach can distinguish verified results from a projection."]
];
const choices=["Student athlete","Nonprofit","Product launch","Retreat or event","Personal brand"];
const stories=["Give coaches a reason to watch.","Turn interest into participation.","Show what goes into the product.","Let the retreat begin online.","Give your work a clear point of view."];

// One continuous field. Each discipline changes the geometry of the same paths.
function Field({step}:{step:number}){
 return <svg className="sxField" viewBox="0 0 900 800" fill="none" aria-hidden="true">
 <defs><linearGradient id="sxInk"><stop stopColor="currentColor" stopOpacity="0"/><stop offset=".28" stopColor="currentColor"/><stop offset=".78" stopColor="currentColor"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs>
 {Array.from({length:64},(_,i)=>{
 const t=i/63,y=t*490+155,bend=[330,120,-230,440][step];
 const d=`M-40 ${y} C240 ${y+bend*(1-t)} 250 ${80+t*660} 450 ${380+t*40} S710 ${y-bend*t} 970 ${y-90}`;
 return <path key={i} d={d} stroke="url(#sxInk)" opacity={i%9===0?.85:.34} strokeWidth={i%9===0?1.6:.8}/>
 })}
 <g transform="translate(450 400)"><circle r="305" stroke="currentColor" opacity=".23" strokeDasharray="1 7"/>
 <g className="sxOrbit"><circle r="275" stroke="currentColor" opacity=".16"/><circle r="5" cx="275" fill="currentColor"/><circle r="3" cx="-275" fill="currentColor"/></g></g>
 </svg>
}

export default function CorporateHome(){
 const [step,setStep]=useState(0);
 const [pick,setPick]=useState<number|null>(null);
 const index=pick??0,world=worlds[index],offer=recordOffers[world.id];
 return <div className="sx">
 <style>{css}</style>
 <section className="sxHero" data-navigation-context="Corporate">
 <div className="sxIntro"><div className="sxTag"><i/> Mariner Nexus</div>
 <h1>We build<br/>intelligent<br/><em>digital systems.</em></h1>
 <p>From the first impression to the decisions that follow, we design how your business works online.</p>
 <div className="sxLinks"><a href="#explore" className="sxBtn">Explore the work <span>↓</span></a><Link href="/start">Start a project ↗</Link></div></div>
 <div className="sxArt" onPointerMove={e=>{if(e.pointerType!=="mouse")return;const el=e.currentTarget,r=el.getBoundingClientRect();el.style.setProperty("--x",((e.clientX-r.left)/r.width-.5)*32+"px");el.style.setProperty("--y",((e.clientY-r.top)/r.height-.5)*32+"px")}} onPointerLeave={e=>{e.currentTarget.style.setProperty("--x","0px");e.currentTarget.style.setProperty("--y","0px")}}>
 <Field step={step}/><MarkClip className="sxMark" clip="arrival-light" mode="play" priority/>
 </div>
 <div className="sxControls" aria-label="Explore the four disciplines">{stages.map(([name],i)=><button key={name} aria-pressed={step===i} onClick={()=>setStep(i)}><small>0{i+1}</small>{name}<span>↘</span></button>)}</div>
 </section>
 <section className="sxStory" aria-live="polite"><div key={step} className="sxFade"><div className="sxTag">Recruiting / {stages[step][0]}</div><h2>{stages[step][1]}</h2></div><p>{stages[step][2]}</p></section>
 <section id="explore" className="sxWork" data-navigation-context="Work">
 <div className="sxTag"><i/> Selected work</div><h2>What are you building?</h2>
 <div className="sxChoices">{worlds.map((w,i)=><button key={w.id} aria-pressed={index===i} onClick={()=>setPick(i)}>{choices[i]}</button>)}</div>
 <div aria-live="polite" className="sxProject sxFade" key={world.id} style={{background:world.bg,color:world.fg}}>
 <div><div className="sxTag" style={{color:world.accent}}>0{index+1} / {world.name}</div><h3>{stories[index]}</h3>
 <div className="sxLinks"><Link className="sxBtn" style={{background:world.fg,color:world.bg}} href={"/work/"+world.id}>See the project ↗</Link><Link href={"/start?for="+offer.key}>Start yours →</Link></div></div>
 <Image src={world.image} width={1200} height={750} sizes="(max-width:800px) 90vw, 54vw" alt={world.name+" website"}/></div>
 </section>
 <section className="mn-home-nexus mn-environment-dark sxNexus" data-navigation-context="Nexus"><Container><div className="sxTag">The Nexus</div><h2>What needs to change?</h2><NexusExperience/></Container></section>
 <section className="sxClose"><Field step={step}/><div className="sxTag">Mariner Nexus</div><h2>What could <em>yours</em> become?</h2><Link className="sxBtn" href={pick===null?"/start":"/start?for="+offer.key}>{pick===null?"Start a project":"Start yours"} ↗</Link></section>
 </div>
}

const css=`
.sx{--paper:#f6f8f5;--ink:#101915;--a:#006853;--soft:#475953;--hair:#13282033;--pad:6vw;background:var(--paper);color:var(--ink);overflow:clip}
[data-theme=dark] .sx{--paper:#080e0d;--ink:#f4f8f4;--soft:#bccac6;--a:#83efd0;--hair:#d4fff52b}
.sxHero{display:grid;grid-template-columns:52% 48%;align-items:center;position:relative;padding:0 var(--pad);min-height:calc(100svh - 80px);grid-template-rows:1fr auto;isolation:isolate}
.sxIntro{padding:6vh 0;z-index:1}
.sxTag,.sxControls small{font:500 12px/1.4 ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--a);display:flex;align-items:center;gap:12px}
.sxTag i{width:28px;height:2px;background:currentColor}
.sx h1,.sx h2,.sx h3{font-family:var(--font-geist-sans),sans-serif;font-weight:500;letter-spacing:-.068em;line-height:1.01;color:inherit;text-wrap:balance}
.sx h1{font-size:min(6.6vw,11vh);margin:26px 0}
.sx em{font-family:var(--font-source-serif),Georgia,serif;font-weight:400;color:var(--a);letter-spacing:-.075em}
.sxIntro p,.sxStory p{font-size:clamp(17px,1.35vw,22px);max-width:42ch;line-height:1.55;color:var(--soft)}
.sxLinks{display:flex;gap:clamp(16px,2vw,36px);align-items:center;margin-top:32px;font-size:15px;flex-wrap:wrap}
.sxLinks a:hover{text-decoration:underline;text-underline-offset:5px}
.sx .sxBtn{display:inline-flex;gap:24px;align-items:center;background:var(--a);color:var(--paper);padding:15px 23px;border-radius:50px;font-weight:550;font-size:15px;transition:transform .3s}
.sxBtn:hover{transform:translateY(-3px)}
.sxArt{position:absolute;width:65vw;right:-6vw;top:calc(50% - 42px);transform:translateY(-50%);aspect-ratio:9/8;display:grid;place-items:center;background:radial-gradient(ellipse closest-side,#31cfa522,transparent)}
.sxField{position:absolute;width:100%;height:100%;inset:0;color:var(--a);pointer-events:none}
.sxField path{transition:d 1s cubic-bezier(.2,.8,.2,1)}
.sxOrbit{animation:sxSpin 32s linear infinite}
@keyframes sxSpin{to{transform:rotate(360deg)}}
.sxArt .sxMark{width:57%;aspect-ratio:1;position:relative;transform:translate(var(--x,0px),var(--y,0px));transition:transform .45s ease-out;filter:drop-shadow(0 28px 30px #0003)}
.sxControls{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,1fr);z-index:1}
.sx button{cursor:pointer}
.sxControls button{display:flex;align-items:center;gap:16px;padding:26px 1.6vw 26px 0;border-top:1px solid var(--hair);font-size:clamp(16px,1.55vw,28px);letter-spacing:-.04em}
.sxControls span{margin-left:auto;opacity:0}
.sxControls button:is([aria-pressed=true],:hover){color:var(--a);border-color:currentColor}
.sxControls button[aria-pressed=true] span{opacity:1}
.sxStory,.sxProject{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:5vw}
.sxStory{padding:5vw var(--pad);background:#37a18a0e;border-bottom:1px solid var(--hair)}
.sx h2{font-size:clamp(38px,5.6vw,104px);margin:24px 0 36px}
.sxStory h2,.sx h3{font-size:clamp(32px,3.5vw,72px);margin:16px 0 0}
.sxWork{padding:8vw var(--pad);scroll-margin-top:74px}
.sxChoices{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:24px}
.sxChoices button{padding:12px 18px;border:1px solid var(--hair);border-radius:40px;font-size:15px}
.sxChoices button[aria-pressed=true],.sxChoices button:hover{background:var(--ink);color:var(--paper)}
.sxProject{padding:5vw;grid-template-columns:4fr 6fr;border-radius:18px;border:1px solid var(--hair)}
.sxProject img{width:100%;height:auto;border-radius:8px;box-shadow:0 22px 60px #0003}
.sxFade{animation:sxIn .55s both}
@keyframes sxIn{from{opacity:0;transform:translateY(15px)}}
.sx .sxNexus{background:#0c1412;color:white;padding:7vw 0;--a:#83efd0}
.sxClose{position:relative;isolation:isolate;overflow:hidden;text-align:center;padding:12vw 5vw}
.sxClose .sxTag{justify-content:center}
.sxClose svg{z-index:-1;opacity:.24;transform:scale(2)}
.sx :focus-visible{outline:3px solid currentColor;outline-offset:5px}
@media(max-width:800px){
.sxHero{display:flex;flex-direction:column;align-items:stretch;min-height:0}
.sxIntro{padding:36px 0 0}
.sx h1{font-size:12vw;margin:18px 0}
.sxArt{position:relative;top:auto;right:auto;transform:none;width:108vw;margin:-4vw -10vw;max-height:52vh}
.sxArt .sxMark{width:min(62vw,42vh)}
.sxLinks{margin-top:20px;font-size:14px}
.sx .sxBtn{padding:13px 17px;gap:12px;font-size:14px}
.sxControls{grid-template-columns:1fr 1fr}
.sxControls button{gap:8px;padding:15px 8px 15px 0}
.sxStory,.sxProject{grid-template-columns:1fr;padding:36px var(--pad)}
.sxWork,.sx .sxNexus,.sxClose{padding-block:64px}
.sxProject img{grid-row:1}
.sxChoices button{font-size:14px;padding:10px 13px}
}
@media(prefers-reduced-motion:reduce){.sx *{animation:none!important;transition:none!important}.sxArt .sxMark{transform:none}}
`;