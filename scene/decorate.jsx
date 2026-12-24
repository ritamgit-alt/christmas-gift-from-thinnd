import React,{useEffect,useRef,useState} from 'react';
import {palette,colors} from './ornaments';

function Icon({type}){
  const paths={
    burst:'M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3',
    ornament:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 6V3h4v3M8 13q.4-2 2-3'
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[type]}/></svg>
}

// `left` counts the baubles a visitor can still hang on the shared tree.
export function Decorate({stage,hung,left,loading,full,children}){
  const out=loading||left===0;
  const [tray,setTray]=useState(false);
  const drag=useRef(),ghost=useRef(),dock=useRef();
  useEffect(()=>{
    const dismiss=e=>{
      if(e.key==='Escape'||(!e.key&&(!dock.current.contains(e.target)||e.target.closest('.messages'))))setTray(false);
    };
    window.addEventListener('keydown',dismiss);
    document.addEventListener('pointerdown',dismiss,true);
    return ()=>{
      window.removeEventListener('keydown',dismiss);
      document.removeEventListener('pointerdown',dismiss,true);
    };
  },[]);
  function choose(color,x,y){
    const slot=stage.current.place(color,x,y);
    if(slot===null){
      if(x===undefined)full?.();
      return;
    }
    setTray(false);hung?.(slot,color);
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
  return <div className="decor" ref={dock}>
    <button className="open-tray" aria-label="Decorate" aria-expanded={tray} onClick={()=>setTray(!tray)}><Icon type="ornament"/>Decorate</button>
    <nav aria-label="Decorate the tree" className={'palette'+(tray?' expanded':'')}>
      <span className="tip">{loading?'Loading the tree…':left===0?'All your baubles are up':'Drag a bauble to the tree'}</span>
      {palette.map((ink,i)=><button key={ink} aria-label={colors[i]+' bauble'} title={colors[i]+' bauble'} disabled={out}
        onPointerDown={e=>start(e,i)} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
        onClick={e=>{if(e.detail===0)choose(i)}} style={{'--ink':ink}}><i className="orb"/></button>)}
      {left!==undefined&&<small aria-live="polite">{left} left</small>}
    </nav>
    <i className="ghost orb" ref={ghost} hidden/>
    <button className="scatter" aria-label="Explode tree" title="Explode tree" onClick={()=>{setTray(false);stage.current.scatter()}}><Icon type="burst"/><span>Explode</span></button>
    <small className="credit">Made by <span>Thinnd</span></small>
    {children}
  </div>
}
