import React,{useLayoutEffect,useRef} from 'react';
import {slots,palette} from './ornaments';

const keyName='fir-notes-v2-public',limit=140;

// Notes never leave this browser: not in the link, and not over the network.
export function readNotes(){
  const notes=new Map();
  try{
    const saved=JSON.parse(localStorage.getItem(keyName));
    if(Array.isArray(saved))for(const pair of saved){
      if(!Array.isArray(pair))continue;
      const [slot,text]=pair;
      if(Number.isInteger(slot)&&slots[slot]&&typeof text==='string'&&text.trim())notes.set(slot,text.slice(0,limit));
    }
  }catch{}
  return notes;
}
export function writeNote(notes,slot,text){
  const next=new Map(notes);
  // Clearing the words takes the tag off.
  if(text.trim())next.set(slot,text.trim());
  else next.delete(slot);
  try{localStorage.setItem(keyName,JSON.stringify([...next]))}catch{}
  return next;
}

export function Note({text,color,close}){
  const ref=useRef(),field=useRef();
  useLayoutEffect(()=>{
    const el=ref.current;
    el.showModal();
    // A phone would cover the close-up with its keyboard, so wait for a tap there.
    if(!text&&matchMedia('(hover:hover)').matches)field.current.focus({preventScroll:true});
    else el.focus({preventScroll:true});
    return ()=>el.close();
  },[]);
  const done=()=>close(field.current.value);
  return <dialog className="note" ref={ref} tabIndex={-1} aria-label="Bauble note" style={{'--ink':palette[color]}}
    onCancel={e=>{e.preventDefault();done()}} onClick={e=>{if(e.target===ref.current)done()}}>
    <i className="orb" aria-hidden="true"/>
    <form onSubmit={e=>{e.preventDefault();done()}}>
      <textarea ref={field} aria-label="Your private note" aria-describedby="note-privacy" defaultValue={text}
        maxLength={limit} rows={4} placeholder="Write a little note…"/>
      <p id="note-privacy">Private. Only saved on this device.</p>
      <button>Done</button>
    </form>
  </dialog>
}
