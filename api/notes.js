// The shared baubles and messages on the public tree. Everything lives in one
// private JSON file, and each change is written only if nobody else got in first.
import {createHash,randomUUID,timingSafeEqual} from 'node:crypto';
import {setTimeout as pause} from 'node:timers/promises';
import {BlobPreconditionFailedError,get,put} from '@vercel/blob';
import {RegExpMatcher,TextCensor,asteriskCensorStrategy,englishDataset,englishRecommendedTransformers} from 'obscenity';

// Previews keep their own tree, so trying something out never touches the real one.
const file=process.env.VERCEL_ENV==='production'?'tree.json':'preview.json',access='private';
const places=258,colours=12,perVisitor=10,longest=140;
const otherHome='https://ritamgit-alt.github.io';

const swearing=new RegExpMatcher({...englishDataset.build(),...englishRecommendedTransformers});
const censor=new TextCensor().setStrategy(asteriskCensorStrategy());
const hash=s=>createHash('sha256').update(s).digest('hex');

class Refusal extends Error{
  constructor(status,reason){super(reason);this.status=status}
}
function clean(text){
  if(typeof text!=='string')throw new Refusal(400,'text');
  // Drop control characters and the marks that reverse the text around them.
  const plain=text.replace(/\s+/g,' ').replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu,'').trim().slice(0,longest).toWellFormed();
  return censor.applyTo(plain,swearing.getAllMatches(plain,true));
}
async function read(fresh){
  const found=await get(file,{access,useCache:!fresh});
  if(!found)return {items:[],etag:null};
  const {items}=await new Response(found.stream).json();
  return {items,etag:found.blob.etag.replace(/^W\//,'')};
}
async function change(edit){
  for(let attempt=0;attempt<6;attempt++){
    const {items,etag}=await read(true);
    const result=edit(items);
    try{
      await put(file,JSON.stringify({items:result.items}),{access,contentType:'application/json',cacheControlMaxAge:60,
        ...(etag?{allowOverwrite:true,ifMatch:etag}:{})});
      return result;
    }catch(e){
      // Without an etag this was the first bauble ever, and someone else's landed first.
      if(etag&&!(e instanceof BlobPreconditionFailedError))throw e;
      await pause(40+Math.random()*160*(attempt+1));
    }
  }
  throw new Refusal(503,'busy');
}

const actions={
  hang(items,{owner,slot,color,text}){
    if(!Number.isInteger(slot)||slot<0||slot>=places||!Number.isInteger(color)||color<0||color>=colours)throw new Refusal(400,'bauble');
    if(items.some(i=>i.slot===slot))throw new Refusal(409,'taken');
    if(items.filter(i=>i.owner===owner).length>=perVisitor)throw new Refusal(403,'limit');
    const id=randomUUID();
    return {id,items:[...items,{id,owner,slot,color,text:clean(text??''),at:Date.now()}]};
  },
  write(items,{owner,id,text}){
    const mine=items.find(i=>i.id===id);
    if(!mine)throw new Refusal(404,'gone');
    if(mine.owner!==owner)throw new Refusal(403,'owner');
    const words=clean(text);
    return {id,items:items.map(i=>i===mine?{...i,text:words}:i)};
  },
  remove(items,{owner,id,keeper}){
    const target=items.find(i=>i.id===id);
    if(target&&target.owner!==owner&&!keeper)throw new Refusal(403,'owner');
    return {items:items.filter(i=>i!==target)};
  }
};
// The site's owner can take down any bauble with the passphrase in OWNER_KEY.
function isKeeper(phrase){
  const key=process.env.OWNER_KEY;
  return !!key&&typeof phrase==='string'&&timingSafeEqual(Buffer.from(hash(phrase)),Buffer.from(hash(key)));
}

// A light brake on scripts, kept in memory by each running copy.
const recent=new Map();
function brake(request){
  const from=request.headers.get('x-real-ip')||'unknown',now=Date.now();
  if(recent.size>2000)recent.clear();
  const times=(recent.get(from)||[]).filter(t=>now-t<6e5);
  if(times.length>=60)throw new Refusal(429,'slow');
  recent.set(from,[...times,now]);
}
function fromCard(request){
  const origin=request.headers.get('origin');
  if(origin===otherHome)return true;
  try{return new URL(origin).host===(request.headers.get('x-forwarded-host')||request.headers.get('host'))}catch{return false}
}
// Only Vercel's own cache may reuse a list. Browsers always ask again.
const reply=(body,status=200,shared='no-store')=>Response.json(body,{status,headers:{
  'Access-Control-Allow-Origin':'*','Cache-Control':'no-store','Vercel-CDN-Cache-Control':shared}});
// Visitors never see who hung what, only the baubles themselves.
const shown=items=>items.map(({id,slot,color,text})=>({id,slot,color,text}));
function failed(e){
  if(e instanceof Refusal)return reply({error:e.message},e.status);
  console.error('Notes unavailable:',e);
  return reply({error:'unavailable'},503);
}

export async function GET(request){
  try{
    const fresh=new URL(request.url).searchParams.has('fresh');
    if(fresh)brake(request);
    const {items}=await read(fresh);
    return reply({items:shown(items)},200,fresh?'no-store':'max-age=10, stale-while-revalidate=20');
  }catch(e){return failed(e)}
}
export async function POST(request){
  try{
    if(!fromCard(request))throw new Refusal(403,'origin');
    brake(request);
    const raw=await request.text();
    if(raw.length>2000)throw new Refusal(413,'long');
    let body;
    try{body=JSON.parse(raw)}catch{throw new Refusal(400,'json')}
    const {action,me,phrase}=body??{};
    if(!Object.hasOwn(actions,action)||typeof me!=='string'||!/^[0-9a-f]{32}$/.test(me))throw new Refusal(400,'request');
    const {id,items}=await change(items=>actions[action](items,{...body,owner:hash(me),keeper:isKeeper(phrase)}));
    return reply({id,items:shown(items)});
  }catch(e){return failed(e)}
}
export function OPTIONS(){
  return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':'*',
    'Access-Control-Allow-Methods':'GET, POST','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400'}});
}
