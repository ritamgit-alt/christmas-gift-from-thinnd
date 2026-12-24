import React, {useLayoutEffect,useRef} from 'react';

// A note and photo for one person, inside the middle present. assets/gift.bin
// is locked with AES-GCM and its key is only in the link sent to that person
// (#gift=...), which browsers don't pass on to the server. Inside: a 12-byte
// nonce, then a 4-byte length, the words as JSON, and the photo.
export const middle=2;
export async function unpackGift(){
  const secret=new URLSearchParams(location.hash.slice(1)).get('gift');
  if(!secret||!window.crypto?.subtle)return null;
  try{
    const raw=Uint8Array.from(atob(secret.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
    const [key,sealed]=await Promise.all([
      crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']),
      fetch('assets/gift.bin').then(r=>r.ok?r.arrayBuffer():Promise.reject(new Error(r.status)))
    ]);
    const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:sealed.slice(0,12)},key,sealed.slice(12));
    const end=4+new DataView(plain).getUint32(0);
    const words=JSON.parse(new TextDecoder().decode(plain.slice(4,end)));
    const photo=new Image();
    photo.src=URL.createObjectURL(new Blob([plain.slice(end)],{type:'image/webp'}));
    // Unpack the photo early, or it can appear a moment after the note does.
    await photo.decode().catch(()=>{});
    return {...words,photo};
  }catch(error){
    console.warn('The gift stays closed',error);
    return null;
  }
}
export function GiftNote({gift,close}){
  const ref=useRef(),sheet=useRef();
  useLayoutEffect(()=>{
    const el=ref.current;
    el.showModal();sheet.current.focus({preventScroll:true});
    return ()=>el.close();
  },[]);
  return <dialog ref={ref} className="gift-note" aria-labelledby="gift-title" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
    <button className="shut" aria-label="Close the note" onClick={close}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg>
    </button>
    <div className="sheet" ref={sheet} tabIndex={0}>
      <div className="photo"><img src={gift.photo.src} decoding="sync" width="1200" height="900" alt={gift.alt} draggable="false"/></div>
      <div><h2 id="gift-title">{gift.title}</h2>{gift.lines.map((line,i)=><p key={i}>{line}</p>)}</div>
    </div>
  </dialog>;
}
