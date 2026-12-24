import React, {useLayoutEffect,useRef,useState} from 'react';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
import {giftSpecs} from './parcels';
import {Decorate} from './decorate';
import {createStage,prepareStage} from './stage';
import {musicBox} from './music';
import {openBoard} from './board';
import {Note,Messages} from './notes';
import {GiftNote,middle,unpackGift} from './gift';
import {wishesAmong} from './wishes';

// The invitation loads this bundle early, builds the scene during its star game
// and mounts the card after the third tap.
const invitationScript=document.currentScript?.hasAttribute('data-story')?document.currentScript:null;
const params=new URLSearchParams(invitationScript?.dataset.story || location.search);
const fromDudu=params.get('from')==='dudu';
const recipient=(params.get('to')||'').replace(/[\p{C}<>]/gu,'').trim().slice(0,22);
// Only on the public tree, and only from a link that carries the key.
const packed=fromDudu?null:unpackGift();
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
// Hints at what the tree hides, without giving it away. Each is a pair of lines
// that take turns with the name, because only one line fits above the star.
const hints={
  start:[fromDudu?'Psst, Bubu… I hid some magic in here.':'Psst… this tree is hiding secrets.','Start with the star.'],
  wish:[fromDudu?'Make a wish, Bubu…':'Make a wish…','…then tap once more.'],
  santa:['You found Santa!',fromDudu?'There are wishes in the gifts too.':'There are wishes in the gifts and white tags too.']
};
function Card(){
  const deck=useRef({remaining:[]}),taps=useRef(0);
  const [shower,setShower]=useState(0);
  const root=useRef(),stage=useRef(),box=useRef(),timer=useRef();
  const [music,setMusic]=useState(false),[note,setNote]=useState(null);
  // The shared baubles and messages belong to the public tree. Bubu's tree never
  // contacts the service and keeps its own ending.
  const [board,setBoard]=useState({status:'loading',items:[],left:0});
  const [look,setLook]=useState(null),[toast,setToast]=useState(''),[hint,setHint]=useState('');
  const notes=useRef(),latest=useRef(board),lookTimer=useRef(),toastTimer=useRef(),hintTimer=useRef();
  const [gift,setGift]=useState(null);
  latest.current=board;
  const online=!fromDudu&&board.status==='online';
  function say(text){
    clearTimeout(toastTimer.current);setToast(text);
    toastTimer.current=setTimeout(()=>setToast(''),4200);
  }
  function whisper(lines,wait){
    clearTimeout(hintTimer.current);setHint('');
    hintTimer.current=setTimeout(()=>{
      // Nobody would see it behind a card or in another tab, so try again shortly.
      if(document.hidden||document.querySelector('dialog[open]'))return whisper(lines,1500);
      const next=i=>{
        setHint(lines[i]||'');
        if(lines[i])hintTimer.current=setTimeout(()=>next(i+1),4000);
      };
      next(0);
    },wait);
  }
  // Move in on a bauble, waiting briefly if the camera is still on its way back.
  function lookAt(slot,tries=7){
    clearTimeout(lookTimer.current);clearTimeout(timer.current);
    const color=stage.current.focus(slot);
    if(color!==null)setLook({slot,color,wish:wishAt(slot)});
    else if(tries)lookTimer.current=setTimeout(()=>lookAt(slot,tries-1),150);
  }
  const wishAt=slot=>wishesAmong(latest.current.items).find(w=>w.slot===slot)?.text;
  function tapped(slot){
    const {status,items,left,keeper}=latest.current,item=items.find(i=>i.slot===slot);
    // A bare bauble that nobody has claimed can still carry a message.
    if(!wishAt(slot)&&(status!=='online'||!(item?item.text||item.mine||keeper:left>0)))return false;
    lookAt(slot);
    return true;
  }
  function putBack(text){
    const {slot,color,wish}=look,item=board.items.find(i=>i.slot===slot);
    if(!item&&text&&!wish)notes.current.hang(slot,color,text);
    else if(item?.mine&&text!==item.text)notes.current.write(slot,text);
    setLook(null);stage.current.leave();
  }
  function takeDown(){
    notes.current.remove(look.slot);
    setLook(null);stage.current.leave();
  }
  function hung(slot,color){
    if(!online)return;
    notes.current.hang(slot,color);
    // Let the new bauble light up the fir before moving in.
    clearTimeout(lookTimer.current);
    lookTimer.current=setTimeout(()=>lookAt(slot),520);
  }
  const looked=look&&board.items.find(i=>i.slot===look.slot);
  useLayoutEffect(()=>{
    if(invitationScript)root.current.focus({preventScroll:true});
    document.title=recipient?'Merry Christmas, '+recipient:'Merry Christmas 2026';
    stage.current=createStage(root.current,fromDudu,ready,fromDudu?undefined:tapped);
    if(!fromDudu)notes.current=openBoard(setBoard,say);
    box.current=musicBox(setMusic);
    const keyboard=e=>{
      if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return;
      const way={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if(way&&!e.target.closest('.messages ul')){e.preventDefault();stage.current.turn(...way)}
      if(e.key.toLowerCase()==='r')stage.current.reset();
    };
    window.addEventListener('keydown',keyboard);
    whisper(hints.start,3500);
    packed?.then(setGift);
    return ()=>{clearTimeout(timer.current);clearTimeout(hintTimer.current);clearTimeout(lookTimer.current);clearTimeout(toastTimer.current);notes.current?.close();stage.current.destroy();box.current.destroy();window.removeEventListener('keydown',keyboard)}
  },[]);
  useLayoutEffect(()=>{
    if(fromDudu)return;
    const tags=[...board.items.filter(i=>i.text),...wishesAmong(board.items)].map(i=>i.slot);
    stage.current.show(tags,online?board.items:undefined);
  },[board]);
  function lightStar(){
    // The star only rings while Santa is overhead.
    if(stage.current.star()){box.current.star(1);return}
    box.current.star(++taps.current);
    if(taps.current===3){
      setShower(n=>n+1);
      whisper(hints.wish,600);
    }
    if(taps.current===4){
      taps.current=0;
      clearTimeout(hintTimer.current);setHint('');
      stage.current.santa().then(trip=>{
        if(!trip)return setShower(n=>n+1);
        box.current.santa(trip);
        whisper(hints.santa,(trip.still?7:trip.time+1)*1000);
      });
    }
  }
  const open=i=>{
    clearTimeout(timer.current);clearTimeout(lookTimer.current);stage.current.gift(i);box.current.gift(i);
    timer.current=setTimeout(async()=>setNote(i===middle&&await packed||drawWish(deck.current)),matchMedia('(prefers-reduced-motion: reduce)').matches?0:345);
  };
  return <main ref={root} tabIndex={-1} aria-labelledby="greeting">
    <div className="scenery" aria-hidden="true">
      <canvas id="village"/>
      <canvas id="horizon"/>
      <div id="moon"/>
      {shower>0&&<div className="shower" key={shower}>
        <i/><i/><i/><i/><i/><i/><i/>
      </div>}
      <canvas id="glow"/>
      <canvas id="sleigh"/>
      <div id="fallback"/>
      <canvas id="fir"/>
      <canvas id="flakes"/>
    </div>
    <header>
      <h1 id="greeting">Merry Christmas</h1>
      <div className={'under'+(hint?' whispering':'')}>
        <div className={'year'+(recipient?' named':'')}><i/>{recipient?'For '+recipient:'2026'}<i/></div>
        <p className="hint" role="status">{hint&&<span key={hint}>{hint}</span>}</p>
      </div>
    </header>
    <button className="music" aria-label={music?'Pause music':'Play music'} title={music?'Pause music':'Play music'} aria-pressed={music} onClick={()=>box.current.toggleAudio()}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {music?<path d="M9 5v14M15 5v14" strokeWidth="3"/>:<><path d="M9 17V6L20 3v12M9 10l11-3"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5"/></>}
      </svg>
    </button>
    <button className="star-btn" aria-label="Light up the star" aria-description="Tap three times for shooting stars, then once more for a surprise" onClick={lightStar}/>
    {giftSpecs.map((_,i)=><button key={i} className="present" aria-label={'Unwrap present '+(i+1)} onClick={()=>open(i)}>
      {i===middle&&gift&&<span className="open-me" aria-hidden="true">open me</span>}
    </button>)}
    {fromDudu?<Decorate stage={stage}/>:
      <Decorate stage={stage} hung={hung} loading={board.status==='loading'} left={online?board.left:undefined}
        full={()=>say('No free branches on this side. Turn the tree and try again.')}>
        <Messages board={board} read={lookAt}/>
        <div className="toast" role="status">{toast}</div>
      </Decorate>}
    <footer>
      <svg viewBox="0 0 32 19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 6C-4 9 2 14 15 14S34 9 27 6M11 10l5 4-5 4M22 4C18 3 14 3 10 4"/></svg>
      <span className="turn">Drag to look around</span><b aria-hidden="true">✦</b><span>Tap a present</span>
      {online&&<><b aria-hidden="true">✦</b><span>Tap a bauble to read or leave a message</span></>}
    </footer>
    {typeof note==='string'&&<Wish message={note} close={()=>setNote(null)}/>}
    {note?.photo&&<GiftNote gift={note} close={()=>{setNote(null);setGift(null)}}/>}
    {look&&<Note key={look.slot} text={look.wish||looked?.text||''} color={look.color} wish={!!look.wish} write={!look.wish&&(!looked||looked.mine)}
      close={putBack} remove={looked&&(looked.mine||board.keeper)?takeDown:undefined}/>}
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
