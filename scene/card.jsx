import React, {useLayoutEffect,useRef,useState} from 'react';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
import {giftSpecs} from './parcels';
import {Decorate} from './decorate';
import {createStage,prepareStage} from './stage';
import {musicBox} from './music';
import {Note,readNotes,writeNote} from './notes';

// The invitation loads this bundle early, builds the scene during its star game
// and mounts the card after the third tap.
const invitationScript=document.currentScript?.hasAttribute('data-story')?document.currentScript:null;
const params=new URLSearchParams(invitationScript?.dataset.story || location.search);
const fromDudu=params.get('from')==='dudu';
const recipient=(params.get('to')||'').replace(/[\p{C}<>]/gu,'').trim().slice(0,22);
const wishes=[
  'If I could wrap up a hug, you’d be opening it right now.',
  'Save me a dance, even if it’s just in the kitchen.',
  'My favourite part of Christmas is getting to share it with you.',
  'Here’s to the little things we’ll still be laughing about next Christmas.',
  'I’d pick you again, in every winter.',
  'I hung the brightest star up there for you. Tap it three times and make a wish.',
  'You get the last marshmallow. That’s how you know I love you.',
  'If the world turned into a snow globe tonight, I’d want to be inside it with you.',
  'One Christmas kiss for each snowflake. We might be here a while.',
  'I hope we’re still untangling Christmas lights together when we’re eighty.',
  'I saved you the warm side of the blanket. Come closer.',
  'My wish for next Christmas? Waking up beside you.'
];
const extras=[
  'May you always have a warm place to come home to.',
  'Here’s to long dinners and one more story before everyone goes home.',
  'I hope the new year brings you a reason to smile every day.',
  'May there always be someone to save you the last slice.',
  'A little Christmas magic to keep in your pocket all year.',
  'May the lights stay on long after the last present is opened.',
  'Tap the big star three times. Make a wish before the last shooting star fades.',
  'I hope someone saves you the very best piece of Christmas cake.',
  'Wishing you a slow Christmas morning and a very full stocking.',
  'May the people you miss feel a little closer this Christmas.',
  'Here’s to one more walk under the Christmas lights.',
  'May the new year bring good news to your doorstep.'
];
// Draw without replacement, including across the boundary between two rounds.
function drawWish(deck){
  if(!deck.remaining.length)deck.remaining=(fromDudu?wishes:extras).slice();
  const choices=deck.remaining.filter(w=>w!==deck.last);
  const next=choices[Math.floor(Math.random()*choices.length)];
  deck.remaining.splice(deck.remaining.indexOf(next),1);
  deck.last=next;
  return next;
}
function Wish({message,close}){
  const ref=useRef();
  useLayoutEffect(()=>{const el=ref.current;el.showModal();return ()=>el.close()},[]);
  return <dialog ref={ref} aria-labelledby="dear" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
    <article>
      <button className="close" aria-label="Close wish" onClick={close}>×</button>
      <span className="seal" aria-hidden="true">♥</span>
      <h2 id="dear">{recipient?'Dear '+recipient+',':'A Christmas wish'}</h2>
      <p>{message}</p>
      <div className="signed">{fromDudu?'With love, Dudu':'Merry Christmas'}</div>
    </article>
  </dialog>
}
function Card(){
  const deck=useRef({remaining:[]}),taps=useRef(0);
  const [shower,setShower]=useState(0);
  const root=useRef(),stage=useRef(),box=useRef(),timer=useRef();
  const [music,setMusic]=useState(false),[note,setNote]=useState(null);
  // Bauble notes belong to the public tree. Bubu's tree keeps its own ending.
  const [notes,setNotes]=useState(()=>fromDudu?new Map():readNotes()),[look,setLook]=useState(null);
  const lookTimer=useRef();
  function lookAt(slot){
    clearTimeout(lookTimer.current);clearTimeout(timer.current);
    const color=stage.current.focus(slot);
    if(color!==null)setLook({slot,color});
  }
  function putBack(text){
    setNotes(writeNote(notes,look.slot,text));setLook(null);
    stage.current.leave();
  }
  useLayoutEffect(()=>{
    if(invitationScript)root.current.focus({preventScroll:true});
    document.title=recipient?'Merry Christmas, '+recipient:'Merry Christmas 2026';
    stage.current=createStage(root.current,fromDudu,ready,fromDudu?undefined:lookAt);
    box.current=musicBox(setMusic);
    const keyboard=e=>{
      if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return;
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();stage.current.turn(e.key==='ArrowRight'?1:-1);
      }
      if(e.key.toLowerCase()==='r')stage.current.reset();
    };
    window.addEventListener('keydown',keyboard);
    return ()=>{clearTimeout(timer.current);clearTimeout(lookTimer.current);stage.current.destroy();box.current.destroy();window.removeEventListener('keydown',keyboard)}
  },[]);
  useLayoutEffect(()=>{if(!fromDudu)stage.current.tag([...notes.keys()])},[notes]);
  function lightStar(){
    stage.current.star();
    if(++taps.current===3){
      taps.current=0;
      setShower(n=>n+1);
    }
  }
  const open=i=>{
    clearTimeout(timer.current);clearTimeout(lookTimer.current);stage.current.gift(i);
    timer.current=setTimeout(()=>setNote(drawWish(deck.current)),matchMedia('(prefers-reduced-motion: reduce)').matches?0:345);
  };
  return <main ref={root} tabIndex={-1} aria-labelledby="greeting">
    <div className="scenery" aria-hidden="true">
      <canvas id="village"/>
      <div id="moon"/>
      {shower>0&&<div className="shower" key={shower}>
        <i/><i/><i/><i/><i/><i/><i/>
      </div>}
      <div id="fallback"/>
      <canvas id="fir"/>
      <canvas id="flakes"/>
    </div>
    <header>
      <h1 id="greeting">Merry Christmas</h1>
      <div className={'year'+(recipient?' named':'')}><i/>{recipient?'For '+recipient:'2026'}<i/></div>
    </header>
    <button className="music" aria-label={music?'Pause music':'Play music'} title={music?'Pause music':'Play music'} aria-pressed={music} onClick={()=>box.current.toggleAudio()}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {music?<path d="M9 5v14M15 5v14" strokeWidth="3"/>:<><path d="M9 17V6L20 3v12M9 10l11-3"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5"/></>}
      </svg>
    </button>
    <button className="star-btn" title="Tap three times for shooting stars" aria-label="Light up the star" aria-description="Tap three times for shooting stars" onClick={lightStar}/>
    {giftSpecs.map((_,i)=><button key={i} className="present" aria-label={'Unwrap present '+(i+1)} onClick={()=>open(i)}/>)}
    <Decorate stage={stage} hung={slot=>{
      // Let the new bauble light up the fir before moving in.
      if(!fromDudu){clearTimeout(lookTimer.current);lookTimer.current=setTimeout(()=>lookAt(slot),520)}
    }}/>
    {!fromDudu&&notes.size>0&&<div className="my-notes">
      {[...notes].map(([slot,text])=><button key={slot} onClick={()=>lookAt(slot)}>Open your note: {text}</button>)}
    </div>}
    <footer>
      <svg viewBox="0 0 32 19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 6C-4 9 2 14 15 14S34 9 27 6M11 10l5 4-5 4M22 4C18 3 14 3 10 4"/></svg>
      <span className="turn">Drag to turn</span><b aria-hidden="true">✦</b><span>Tap a present</span>
      {!fromDudu&&<><b aria-hidden="true">✦</b><span>Tap a bauble to leave a note</span></>}
    </footer>
    {note!==null&&<Wish message={note} close={()=>setNote(null)}/>}
    {look&&<Note key={look.slot} text={notes.get(look.slot)||''} color={look.color} close={putBack}/>}
  </main>
}
let ready=null,shown=false;
function showTree(){
  shown=true;
  const card=createRoot(document.getElementById('root'));
  // Mount in the same task that removes the invitation so no empty frame shows.
  flushSync(()=>card.render(<Card/>));
}
if(invitationScript){
  invitationScript.showTree=showTree;
  invitationScript.prepareTree=async waiting=>{
    const stage=await prepareStage(waiting);
    if(shown)stage.world?.renderer.forceContextLoss();
    else ready=stage;
  };
}else showTree();
