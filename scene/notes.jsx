import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {palette} from './ornaments';
import {longest} from './board';

// `write` is false on someone else's note and on a `wish` the card came with. `remove` is missing when there is
// nothing to take down.
export function Note({text,color,wish,write,close,remove}){
  const ref=useRef(),field=useRef();
  useLayoutEffect(()=>{
    const el=ref.current;
    el.showModal();
    // A phone would cover the close-up with its keyboard, so wait for a tap there.
    if(write&&!text&&matchMedia('(hover:hover)').matches)field.current.focus({preventScroll:true});
    else el.focus({preventScroll:true});
    return ()=>el.close();
  },[]);
  // A touch keyboard covers the page without resizing it. Keep the whole note above it.
  useEffect(()=>{
    const view=window.visualViewport,el=ref.current;
    if(!write||!view)return;
    const lift=()=>{
      el.style.marginTop='';
      if(view.scale>1.05)return;
      const {top,bottom}=el.getBoundingClientRect();
      const under=bottom+8-view.offsetTop-view.height,room=top-8-view.offsetTop;
      if(under>0&&room>0)el.style.marginTop=-Math.min(under,room)+'px';
    };
    for(const name of ['resize','scroll'])view.addEventListener(name,lift);
    return ()=>{
      for(const name of ['resize','scroll'])view.removeEventListener(name,lift);
      // Safari can leave the page pushed up once its keyboard has gone.
      scrollTo(0,0);
    };
  },[]);
  const done=()=>close(write?field.current.value.trim():text);
  return <dialog className="note" ref={ref} tabIndex={-1} aria-label="Bauble message" style={{'--ink':palette[color]}}
    onCancel={e=>{e.preventDefault();done()}} onClick={e=>{
      if(e.target!==ref.current)return;
      done();
      // A tap on another message goes straight there.
      const {clientX,clientY}=e;
      setTimeout(()=>document.elementFromPoint(clientX,clientY)?.closest('.messages li button')?.click());
    }}>
    <i className="orb" aria-hidden="true"/>
    <form onSubmit={e=>{e.preventDefault();done()}}>
      {write?<textarea ref={field} aria-label="Your message" aria-describedby="note-readers" defaultValue={text}
        maxLength={longest} rows={4} placeholder="Write your message"/>:<p className="words" dir="auto">{text}</p>}
      <div>
        {write&&<p id="note-readers">Everyone can read this.</p>}
        {wish&&<p id="note-readers">A little wish from this card</p>}
        {remove&&<button type="button" className="take-down" onClick={remove}>Take down</button>}
      </div>
      <button className="done">Done</button>
    </form>
  </dialog>
}

const large=matchMedia('(min-width:930px) and (min-height:610px) and (min-aspect-ratio:5/4)');
export function Messages({board,read}){
  const [open,setOpen]=useState(large.matches),panel=useRef();
  const list=board.items.filter(i=>i.text).reverse();
  useEffect(()=>{
    const resize=()=>setOpen(large.matches);
    const dismiss=e=>{
      if(large.matches||document.querySelector('dialog[open]'))return;
      if(e.key==='Escape'||(!e.key&&!panel.current.contains(e.target)))setOpen(false);
    };
    large.addEventListener('change',resize);
    window.addEventListener('keydown',dismiss);
    document.addEventListener('pointerdown',dismiss,true);
    return ()=>{
      large.removeEventListener('change',resize);
      window.removeEventListener('keydown',dismiss);
      document.removeEventListener('pointerdown',dismiss,true);
    };
  },[]);
  return <aside className={'messages'+(open?' expanded':'')} ref={panel} aria-label="Christmas messages">
    <button className="messages-toggle" aria-label={'Christmas messages, '+list.length} aria-expanded={open} onClick={()=>setOpen(!open)}>
      <svg className="bubble" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M4 4h16v12H9l-5 4zM8 8.5h8M8 12h5"/></svg>
      <span>Christmas messages</span>
      {list.length>0&&<b aria-hidden="true">{list.length}</b>}
      <svg className="fold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
    </button>
    {open&&(list.length>0?<ul tabIndex={-1}>{list.map(i=><li key={i.id}>
      <button dir="auto" style={{'--ink':palette[i.color]}} onClick={()=>{if(!large.matches)setOpen(false);read(i.slot)}}>{i.text}</button>
    </li>)}</ul>:<p>{{
      loading:'Loading messages…',
      online:'No messages yet. Hang a bauble and leave the first one, or tap a white tag for a wish.',
      offline:'The messages can’t be reached right now. You can still decorate.'
    }[board.status]}</p>)}
  </aside>
}
