import {test} from 'node:test';
import assert from 'node:assert/strict';
import {snapshot,sameHardware,readGarage,saveGarage} from '../src/garage.mjs';
import {metrics,validateSession} from '../src/model.mjs';
import {flightScope,analyze,chooseReference,checkPair,fingerprint,importChoices} from '../src/flight-analysis.mjs';

const quad={id:'quad1',name:'Race',size:'2207',kv:'1950',poles:'14'};
function heat(name='A',change={}){
  const samples=Array.from({length:801},(_,i)=>{
    const t=i/100,idle=t>=3&&t<=5,v=idle?0:45;
    return {t,throttle:v,m0:v,m1:v,m2:v,m3:v,gx:v,gy:v,gz:v,current:3.6,voltage:23};
  });
  const windows=Array.from({length:8},(_,i)=>({start:i,end:i+.999,fs:1024,throttle:50,saturation:0,
    axes:[0,1,2].map(()=>({error:12,command:100,terms:[10,8,2,0],filtered:Array(128).fill(.001)}))}));
  return {id:name,name,samples,trim:[0,8],demo:false,drone:snapshot(quad),setup:'',firmware:'Betaflight 4.5.0',
    tuning:{version:1,source:'bbl',windows,config:{},seen:8192,discarded:0},...change};
}
const get=h=>analyze(h,h.tuning);
test('Garage keeps independent heat snapshots across edits and deletions',()=>{
  let saved;
  const store={getItem:()=>saved,setItem:(key,v)=>saved=v};
  saveGarage(store,[quad],quad.id);
  const loaded=readGarage(store);
  assert.equal(loaded.active,quad.id);
  const copy=snapshot(loaded.profiles[0]);
  loaded.profiles[0].kv='2000';
  assert.equal(sameHardware(copy,loaded.profiles[0]),false);
  saveGarage(store,[],'');
  assert.equal(copy.kv,'1950');
  assert.equal(readGarage(store).profiles.length,0);
  assert.throws(()=>snapshot({...quad,poles:'13'}));
  assert.throws(()=>snapshot({...quad,id:'<bad>'}));
});
test('session v5 roundtrip retains snapshot and fingerprint and accepts legacy sessions',()=>{
  const h=heat('A',{tuning:null,fingerprint:'a'.repeat(64)});
  const input={format:'gnd-race',version:5,session:{name:'race',heats:[h]}};
  const copy=validateSession(input).heats[0];
  assert.deepEqual(copy.drone,h.drone);
  assert.notEqual(copy.drone,h.drone);
  assert.equal(copy.fingerprint,h.fingerprint);
  assert.equal(validateSession({...input,version:4}).heats[0].drone,null);
  h.fingerprint='invalid';assert.throws(()=>validateSession(input));
});
test('pause exclusion preserves manual trim and does not integrate across breaks',()=>{
  const h=heat(),a=get(h);
  assert.deepEqual(a.scope.ranges,[[0,3],[5,8]]);
  assert.equal(a.model.windows,6);
  assert.equal(a.stats.duration,6);
  assert.ok(Math.abs(a.stats.mah-6)<1e-8);
  assert.equal(metrics(h).duration,8);
  assert.equal(analyze(h,h.tuning,false).model.windows,8);
  assert.deepEqual(h.trim,[0,8]);
  h.trim=[3,5];const idle=get(h);
  assert.equal(idle.stats.count,0);
  assert.equal(idle.stats.mah,null);
  assert.equal(idle.model.windows,0);
});
test('Debrief uses PID thresholds and excludes idle or missing throttle from bands',()=>{
  const h=heat();
  const levels=[0,34.9,35,70,70,69.9,70,null];
  h.tuning.windows.forEach((w,i)=>w.throttle=levels[i]);
  const {bands}=get(h);
  assert.deepEqual(bands.map(b=>b.count),[2,2,1]);
  assert.ok(Math.abs(bands[0].duration-1.998)<1e-8);
  assert.deepEqual(analyze(h,h.tuning,false).bands.map(b=>b.count),[2,2,3]);
  assert.ok(analyze(h,null).bands.every(b=>b.count===0));
});
test('a brief low throttle, rotation, missing motor or data gap cannot create a pause',()=>{
  for(const field of ['gx','m0','gap']){
    const h=heat();
    if(field==='gap')h.samples.splice(380,50);
    else h.samples[400][field]=field==='gx'?80:null;
    assert.equal(flightScope(h).idle,0);
  }
  const short=heat();short.trim=[3,3.8];assert.equal(flightScope(short).idle,0);
});
test('closest compatible previous heat only, with preference for latest tie',()=>{
  const a=heat(),b=heat('B'),c=heat('C'),d=heat('D',{drone:snapshot({...quad,kv:'2100'})}),e=heat('E');
  assert.equal(chooseReference([a,b,d,c,e],get(c),get).heat,b);
  for(const w of b.tuning.windows)w.throttle=54;
  assert.equal(chooseReference([a,b,d,c,e],get(c),get).heat,a);
  assert.equal(chooseReference([d,c,e],get(c),get),null);
  assert.ok(checkPair(get(c),get(d)).pairs.every(p=>p.delta===null));
  a.fingerprint=c.fingerprint='1'.repeat(64);
  assert.equal(chooseReference([a,c],get(c),get),null);
  b.tuning.capped=true;
  assert.equal(chooseReference([b,c],get(c),get),null);
});
test('deduplication ignores filenames, tracks each flight and CSV scaling separately',async()=>{
  const bytes=new TextEncoder().encode('sample');
  const id=await fingerprint(bytes);
  const a=heat('One',{fingerprint:id}),b=heat('Renamed',{fingerprint:await fingerprint(bytes)});
  const different=await fingerprint(bytes,{timeUnit:'ms'});
  assert.notEqual(different,await fingerprint(bytes,{timeUnit:'s'}));
  const other=heat('Two',{fingerprint:different});
  const result=importChoices([b,other,other],[{name:'Day',heats:[a]}]);
  assert.match(result[0].duplicate,/Day/);
  assert.equal(result[1].duplicate,undefined);
  assert.ok(result[2].duplicate);
});
