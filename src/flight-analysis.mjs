import {metrics,samplesFor,finite} from './model.mjs';
import {buildSetup,compareSetups,nextTrial} from './setup-model.mjs';
import {selectWindows} from './tuning.mjs';
import {sameHardware} from './garage.mjs';

export async function fingerprint(bytes,options){
  const digest=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),
    x=>x.toString(16).padStart(2,'0')).join('');
  const hash=await digest(bytes);
  if(!options)return hash;
  return digest(new TextEncoder().encode(hash+JSON.stringify(options)));
}

export function importChoices(heats,sessions){
  const seen=new Map();
  for(const s of sessions)for(const h of s.heats)if(h.fingerprint)seen.set(h.fingerprint,s.name+' / '+h.name);
  return heats.map(h=>{
    const duplicate=seen.get(h.fingerprint);
    if(h.fingerprint&&!duplicate)seen.set(h.fingerprint,'Questo file / '+h.name);
    return {heat:h,duplicate};
  });
}

// Keep brief throttle chops and any movement. Long gaps are never labelled idle.
export function flightScope(heat,auto=true){
  const rows=samplesFor(heat),pauses=[];
  let first=null,prev=null,known=0,coverage=0;
  function flush(){
    if(first!==null&&prev-first>=1-1e-8)pauses.push([first,prev]);
    first=null;
  }
  for(const p of rows){
    if(prev!==null&&p.t-prev>.1)flush();
    else if(prev!==null)coverage+=p.t-prev;
    const valid=[p.throttle,p.gx,p.gy,p.gz,p.m0,p.m1,p.m2,p.m3].every(finite);
    if(valid)known++;
    if(valid&&p.throttle<=5&&Math.max(p.m0,p.m1,p.m2,p.m3)<=12&&Math.hypot(p.gx,p.gy,p.gz)<=15)first??=p.t;
    else flush();
    prev=p.t;
  }
  flush();
  const start=rows[0]?.t??heat.trim[0],end=rows.at(-1)?.t??heat.trim[1];
  const ranges=[];
  let cursor=start;
  if(auto)for(const [a,b] of pauses){
    if(a>cursor)ranges.push([cursor,a]);
    cursor=b;
  }
  if(cursor<end)ranges.push([cursor,end]);
  return {start,end,ranges,pauses,known,auto,total:rows.length,
    coverage:end>start?100*coverage/(end-start):null,
    idle:pauses.reduce((sum,[a,b])=>sum+b-a,0)};
}

export function activeReport(heat,report,scope){
  if(!report)return null;
  let index=0;
  const windows=report.windows.filter(w=>{
    while(index<scope.ranges.length&&scope.ranges[index][1]<w.start-1e-6)index++;
    const range=scope.ranges[index];
    if(!range)return false;
    const end=range[1]===heat.samples.at(-1)?.t?Infinity:range[1];
    return w.start>=range[0]-1e-6&&w.end<=end+1e-6;
  });
  return {...report,windows};
}

export function analyze(heat,report,auto=true){
  const scope=flightScope(heat,auto);
  const active=activeReport(heat,report,scope);
  const model=buildSetup(heat,active);
  const bands=['low','mid','high'].map(throttle=>{
    const windows=selectWindows(active,{throttle});
    return {throttle,count:windows.length,duration:windows.reduce((sum,w)=>sum+(w.end-w.start),0)};
  });
  const stats=metrics(heat,scope.ranges);
  const issues=[],missing=[];
  for(const finding of model.findings){
    if(finding.id==='retain')continue;
    const shared=['motors','saturation','short','missing'].includes(finding.id);
    const list=['noise','d-noise','bias','saturation','tracking'].includes(finding.id)?issues:missing;
    if(shared&&list.some(f=>f.id===finding.id))continue;
    list.push({...finding,shared});
  }
  return {heat,scope,model,stats,bands,issues,missing,priority:nextTrial(model)};
}

export function checkPair(before,after){
  const result=compareSetups(before.model,after.model,before.heat,after.heat);
  if([before,after].some(x=>x.scope.coverage===null||x.scope.coverage<80))result.warnings.push('Copertura telemetrica inferiore all’80% o assente.');
  if(!result.pairs.some(p=>finite(p.before)&&finite(p.after)))result.warnings.push('Nessuna misura comune sui tre assi.');
  if(result.warnings.length)for(const p of result.pairs)p.delta=null;
  return result;
}

// Insertion order is the only chronology available for many Blackbox files.
export function chooseReference(heats,current,getAnalysis){
  const h=current.heat;
  let best=null,score=Infinity;
  for(let i=heats.indexOf(h)-1;i>=0;i--){
    const other=heats[i];
    if(!other.samples.length||!!other.demo!==!!h.demo||other.firmware!==h.firmware||
      !sameHardware(other.drone,h.drone)||other.setup!==h.setup)continue;
    const before=getAnalysis(other);
    if(checkPair(before,current).warnings.length)continue;
    const a=before.model,b=current.model;
    if(!finite(a.throttle)||!finite(b.throttle))continue;
    let distance=Math.abs(a.throttle-b.throttle)/10;
    for(let k=0;k<3;k++){
      const x=a.summaries[k].command,y=b.summaries[k].command;
      distance+=finite(x)&&finite(y)?Math.abs(x-y)/Math.max(20,x*.25):1;
    }
    if(other.battery!==h.battery)distance+=1;
    if(distance<score){best=before;score=distance;}
  }
  return best;
}
