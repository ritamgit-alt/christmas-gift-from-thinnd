import {slots,palette} from './ornaments';

export const limit=10,longest=140;
// GitHub Pages can't run the service, so that copy of the card uses Vercel's.
const service=(location.hostname.endsWith('.github.io')?'https://christmas-gift-from-thinnd.vercel.app':'')+'/api/notes';
const problems={
  taken:'Someone just hung a bauble there. Try another branch.',
  limit:'You’ve already hung all 10 of your baubles.',
  owner:'Only the person who hung that bauble can change it.',
  slow:'That’s a lot of baubles! Try again in a few minutes.',
  gone:'That bauble has been taken down.'
};
const load=(key,otherwise)=>{try{return JSON.parse(localStorage.getItem(key))??otherwise}catch{return otherwise}};
const store=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};

// Everyone's baubles and messages. Changes show at once, then go to the service
// one at a time. `changed` gets the whole board, `notice` a sentence to show.
export function openBoard(changed,notice){
  let items=[],status='loading',waiting=0,changes=0,closed=false,queue=Promise.resolve();
  let written=load('fir-written',0);
  let me=load('fir-me',null);
  if(!/^[0-9a-f]{32}$/.test(me)){
    me=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
    store('fir-me',me);
  }
  // The card's owner opens #owner=passphrase once to be able to take down any bauble.
  if(location.hash.startsWith('#owner=')){
    try{store('fir-owner',decodeURIComponent(location.hash.slice(7)))}catch{}
    history.replaceState(null,'',location.pathname+location.search);
  }
  const phrase=load('fir-owner',undefined)||undefined;
  const saved=load('fir-mine',[]),mine=new Set(Array.isArray(saved)?saved:[]);
  function tell(){
    if(closed)return;
    const list=items.map(i=>({...i,mine:mine.has(i.id)}));
    changed({status,keeper:!!phrase,items:list,left:limit-list.filter(i=>i.mine).length});
  }
  function accept(list){
    items=list.filter(i=>slots[i.slot]&&palette[i.color]&&typeof i.text==='string');
    status='online';
  }
  async function ask(query,options){
    const response=await fetch(service+query,{...options,signal:AbortSignal.timeout(9000)});
    const reply=await response.json();
    if(!response.ok)throw Object.assign(new Error(reply.error),{reason:reply.error});
    return reply;
  }
  async function refresh(){
    if(waiting||closed)return;
    const before=changes;
    try{
      // Copies near the visitor can be a minute old. Skip them after a change.
      const {items:list}=await ask(Date.now()-written<9e4?'?fresh':'');
      if(changes!==before)return;
      accept(list);
    }catch{
      if(status==='loading')status='offline';
    }
    tell();
  }
  function send(body,undo){
    waiting++;changes++;tell();
    queue=queue.then(async()=>{
      try{
        const details=body();
        if(!details)return;
        const {id,items:list}=await ask('',{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({...details,me,phrase})});
        written=Date.now();store('fir-written',written);
        if(details.action==='hang'){mine.add(id);store('fir-mine',[...mine].filter(m=>!m.startsWith('new-')))}
        if(waiting===1)accept(list);
        return id;
      }catch(e){
        undo();notice(problems[e.reason]||'That didn’t save. Check your connection and try again.');
        if(waiting===1)setTimeout(refresh);
      }
    }).then(id=>{waiting--;tell();return id});
    return queue;
  }
  const timer=setInterval(()=>{
    if(!document.hidden&&!document.querySelector('dialog[open]'))refresh();
  },30000);
  const back=()=>{if(!document.hidden)refresh()};
  document.addEventListener('visibilitychange',back);
  tell();refresh();
  return {
    hang(slot,color,text=''){
      const item={id:'new-'+slot,slot,color,text};
      mine.add(item.id);items=[...items,item];
      send(()=>({action:'hang',slot,color,text}),()=>{item.id=null;items=items.filter(i=>i!==item)})
        .then(id=>{mine.delete('new-'+slot);if(id)item.id=id;tell()});
    },
    write(slot,text){
      const item=items.find(i=>i.slot===slot),before=item?.text;
      if(!item)return;
      item.text=text;
      send(()=>item.id&&{action:'write',id:item.id,text},()=>{item.text=before});
    },
    remove(slot){
      const item=items.find(i=>i.slot===slot);
      if(!item)return;
      items=items.filter(i=>i!==item);
      send(()=>item.id&&{action:'remove',id:item.id},()=>{items=[...items,item]});
    },
    close(){closed=true;clearInterval(timer);document.removeEventListener('visibilitychange',back)}
  };
}
