import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {palette,colors,slots} from './ornaments';

const limit=10;
const shared=location.hash.startsWith('#notes=');
const large=matchMedia('(min-width: 930px) and (min-height: 610px)');
function read(key){
  try{
    const raw=shared?decodeURIComponent(location.hash.slice(7)):localStorage.getItem(key);
    if(!raw||raw.length>5000)return [];
    const items=JSON.parse(raw);
    const valid=(n,i)=>Number.isInteger(n.slot)&&n.slot>=0&&n.slot<slots.length&&
      Number.isInteger(n.color)&&!!palette[n.color]&&typeof n.text==='string'&&n.text.length<=120&&
      items.findIndex(x=>x.slot===n.slot)===i;
    if(Array.isArray(items)&&items.length<=limit&&items.every(valid))return items;
  }catch{}
  return [];
}
function Icon({type}){
  const paths={
    message:'M4 4h16v12H9l-5 4z M8 8h8M8 12h5',
    share:'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    burst:'M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3',
    ornament:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 6V3h4v3M8 13q.4-2 2-3',
    down:'M6 9l6 6 6-6'
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[type]}/></svg>
}
function Paper({children,close}){
  const paper=useRef();
  useLayoutEffect(()=>{const el=paper.current;el.showModal();return ()=>el.close()},[]);
  return <dialog className="paper" ref={paper} onCancel={close} aria-label="Bauble message" onClick={e=>{if(e.target===paper.current)close()}}>
    <div><button className="close" aria-label="Close message" onClick={close}>×</button>{children}</div>
  </dialog>
}

export function Decorate({stage,fromDudu,reader}){
  const key='fir-notes-v1-'+(fromDudu?'bubu':'public');
  const [items,setItems]=useState(()=>read(key));
  const [messages,setMessages]=useState(large.matches),[tray,setTray]=useState(false);
  const [edit,setEdit]=useState(null),[link,setLink]=useState(''),[status,setStatus]=useState('');
  const drag=useRef(),ghost=useRef(),timer=useRef(),dock=useRef();
  const close=()=>{setEdit(null);setLink('')};
  function show(n){
    if(n){stage.current.focus(n.slot);setEdit(n);setTray(false);if(!large.matches)setMessages(false)}
  }
  useEffect(()=>{
    reader.current=slot=>{
      const note=items.find(n=>n.slot===slot);
      if(note||items.length<limit)show(note??{slot,color:slots[slot].color,text:''});
    };
    stage.current.decorate(items);
  },[items]);
  useEffect(()=>{
    const resize=()=>{setTray(false);setMessages(large.matches)};
    const dismiss=e=>{
      if(e.key==='Escape'||(!e.key&&!dock.current.contains(e.target))){
        setTray(false);if(!large.matches)setMessages(false);
      }
    };
    large.addEventListener('change',resize);
    window.addEventListener('keydown',dismiss);
    document.addEventListener('pointerdown',dismiss,true);
    return ()=>{
      clearTimeout(timer.current);large.removeEventListener('change',resize);
      window.removeEventListener('keydown',dismiss);document.removeEventListener('pointerdown',dismiss,true);
    };
  },[]);
  function notify(s){
    clearTimeout(timer.current);setStatus(s);
    timer.current=setTimeout(()=>setStatus(''),3000);
  }
  function save(list){
    setItems(list);close();
    const url=new URL(location.href);
    url.hash=list.length?'notes='+encodeURIComponent(JSON.stringify(list)):'';
    if(shared){history.replaceState(null,'',url);notify('Updated this link');return}
    try{localStorage.setItem(key,JSON.stringify(list));notify('Saved on this device')}
    catch{notify('Saved for this visit. Copy a link to keep it.')}
  }
  function choose(color,x,y){
    if(items.length>=limit)return;
    const slot=stage.current.slot(x,y);
    if(slot==null||slot<0){notify('Drop on a branch, or tap a colour');return}
    show({color,slot,text:''});
  }
  function start(e,color){
    if(e.button!==0||drag.current)return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,color};
  }
  function move(e){
    const g=drag.current;
    if(g?.id!==e.pointerId)return;
    if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>5)g.moved=true;
    if(!g.moved)return;
    const el=ghost.current;
    el.style.setProperty('--ink',palette[g.color]);
    el.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
    el.hidden=false;
  }
  function end(e){
    const g=drag.current;
    if(g?.id!==e.pointerId)return;
    drag.current=null;ghost.current.hidden=true;
    if(e.type==='pointerup'){
      if(g.moved)choose(g.color,e.clientX,e.clientY);
      else choose(g.color);
    }
  }
  async function copy(){
    const url=new URL(location.href);
    url.hash=items.length?'notes='+encodeURIComponent(JSON.stringify(items)):'';
    try{await navigator.clipboard.writeText(url.href);notify(items.length?'Link copied with your notes':'Link copied')}
    catch{setLink(url.href)}
  }
  return <div className="decor" ref={dock}>
    <aside className={'messages'+(messages?' expanded':'')}>
      <button className="message-toggle" aria-label="Christmas messages" aria-expanded={messages} onClick={()=>{setMessages(!messages);setTray(false)}}>
        <Icon type="message"/><span>Christmas messages</span><Icon type="down"/>
      </button>
      {messages&&<div className="list">
        {items.length===0?<p>Tap a white tag or hang a bauble to leave a note.</p>:items.map(n=>
          <button key={n.slot} style={{'--ink':palette[n.color]}} onClick={()=>show(n)}>{n.text}</button>)}
      </div>}
    </aside>
    <button className="copy" aria-label="Copy link with notes" title="Copy link with notes" onClick={copy}><Icon type="share"/></button>
    <button className="open-tray" aria-expanded={tray} onClick={()=>{setTray(!tray);setMessages(false)}}><Icon type="ornament"/>Decorate</button>
    <nav aria-label="Decorate the tree" className={'palette'+(tray?' expanded':'')}>
      <span className="tip">{items.length===limit?'All hung':'Drag a bauble to the tree'}</span>
      {palette.map((ink,i)=><button key={ink} aria-label={colors[i]+' bauble'} title={colors[i]+' bauble'} disabled={items.length>=limit}
        onPointerDown={e=>start(e,i)} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
        onClick={e=>{if(e.detail===0)choose(i)}} style={{'--ink':ink}}><i className="orb"/></button>)}
      <small>{limit-items.length} left</small>
    </nav>
    <i className="ghost orb" ref={ghost} hidden/>
    <button className="scatter" aria-label="Explode baubles" title="Explode baubles" onClick={()=>stage.current.scatter()}><Icon type="burst"/><span>Explode</span></button>
    <div className="toast" role="status">{status}</div>
    {edit&&<Paper close={close}>
      <i className="orb" style={{'--ink':palette[edit.color]}}/>
      <form onSubmit={e=>{
        e.preventDefault();
        const text=e.currentTarget.elements.note.value.trim();
        if(!text){e.currentTarget.elements.note.value="";e.currentTarget.reportValidity();return}
        save([...items.filter(n=>n.slot!==edit.slot),{...edit,text}]);
      }}>
        <textarea name="note" aria-label="Bauble note" defaultValue={edit.text} maxLength={120} placeholder="Write your message" required/>
        <p>Anyone with a copied link can read these notes.</p>
        <div>{edit.text&&<button type="button" onClick={()=>save(items.filter(n=>n.slot!==edit.slot))}>Remove</button>}
        <button type="submit">{edit.text?'Save':'Hang bauble'}</button></div>
      </form>
    </Paper>}
    {link&&<Paper close={close}><p>Copy your tree link</p><input aria-label="Your tree link" readOnly value={link} onFocus={e=>e.target.select()}/></Paper>}
  </div>
}
