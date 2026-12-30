import {analyze,chooseReference,checkPair} from './flight-analysis.mjs';
import {TUNING_AXES} from './tuning.mjs';
import {tuningReportFor} from './tuning-view.mjs';
import {profileDetails} from './garage.mjs';
import {finite,samplesFor} from './model.mjs';

const ink=['#fff200','#65f7ff','#f3f3f3'];
const number=(n,d=1)=>finite(n)?n.toFixed(d):'--';
const metric=(n,unit,d)=>finite(n)?number(n,d)+unit:'--';
const signed=(n,unit)=>finite(n)?(Math.abs(n)<.05?'0.0':(n>0?'+':'')+number(n))+unit:'--';
const labels=[['error','Tracking RMS','°/s'],['hf','Gyro HF','°/s'],['lag','Ritardo','ms']];

function drawFlight(canvas,heat,scope){
  const rows=samplesFor(heat),width=canvas.clientWidth,height=canvas.clientHeight;
  const span=scope.end-scope.start;
  if(!width||span<=0)return;
  const dpr=Math.min(devicePixelRatio||1,2);
  canvas.width=width*dpr;canvas.height=height*dpr;
  const ctx=canvas.getContext('2d');
  ctx.scale(dpr,dpr);
  const x=t=>35+(width-45)*(t-scope.start)/span;
  const y=v=>height-24-(height-36)*v/100;
  ctx.font='12px Consolas, monospace';
  ctx.textAlign='right';
  for(const v of [0,50,100]){
    ctx.strokeStyle='#2e342a';ctx.beginPath();ctx.moveTo(35,y(v));ctx.lineTo(width-10,y(v));ctx.stroke();
    ctx.fillStyle='#a5acab';ctx.fillText(v,29,y(v)+4);
  }
  for(const [a,b] of scope.pauses){
    ctx.fillStyle='#5e492c';ctx.fillRect(x(a),12,Math.max(1,x(b)-x(a)),height-36);
  }
  const ticks=width<480?3:6;
  for(let i=0;i<=ticks;i++){
    const t=scope.start+span*i/ticks;
    ctx.textAlign=i===ticks?'right':i===0?'left':'center';
    ctx.fillStyle='#a5acab';ctx.fillText(number(t,span<10?2:1)+' s',x(t),height-5);
  }
  const stride=Math.max(1,Math.ceil(rows.length/width/3));
  ctx.beginPath();ctx.lineWidth=1.5;ctx.strokeStyle=ink[0];
  let prev=null;
  for(let i=0;i<rows.length;i++){
    const p=rows[i];
    if(!finite(p.throttle)){prev=null;continue;}
    if(prev===null||p.t-prev>.1)ctx.moveTo(x(p.t),y(p.throttle));
    else if(i%stride===0||i===rows.length-1)ctx.lineTo(x(p.t),y(p.throttle));
    prev=p.t;
  }
  ctx.stroke();
}

export function mountDebrief(root,{heat,session,esc,download,open}){
  if(!heat?.samples.length){
    root.innerHTML='<div class="empty"><h2>DEBRIEF / NESSUN LOG</h2><p>La heat selezionata è priva di telemetria.</p><button class="primary" data-action="import"><i data-lucide="upload"></i> Importa log</button></div>';
    return {dispose(){}};
  }
  let auto=true,confirmed=false,manual=null,observer;
  const previous=session.heats.slice(0,session.heats.indexOf(heat)).filter(h=>h.samples.length&&!!h.demo===!!heat.demo);
  const cache=new Map();
  function get(h){
    if(!cache.has(h))cache.set(h,analyze(h,tuningReportFor(h),auto));
    return cache.get(h);
  }
  function render(){
    observer?.disconnect();
    const current=get(heat),{model,stats,scope,bands,issues,missing,priority}=current;
    const candidate=manual===null?chooseReference(session.heats,current,get):null;
    const selected=previous.find(h=>h.id===manual);
    const before=selected?get(selected):candidate;
    const pair=before?checkPair(before,current):null;
    const ok=pair&&!pair.warnings.length;
    const showDelta=ok&&confirmed;
    const axisButton=(a,k)=>{
      const [key,label,unit]=labels[k],v=model.summaries[a][key],other=before?.model.summaries[a][key];
      const delta=showDelta?pair.pairs[a*3+k]?.delta:null;
      const scale=Math.max(1,...model.summaries.map(s=>s[key]??0),...(before?.model.summaries||[]).map(s=>s[key]??0));
      const flag=issues.some(f=>f.axis===a&&f.id===['tracking','noise','tracking'][k]);
      return `<button class="axis-measure" data-open="tuning" data-axis="${a}" title="${label} / ${TUNING_AXES[a]} · Apri PID e filtri">
        <span class="race-muted">${label}</span>
        <strong class="${flag?'race-alert':''}">${metric(v,' '+unit)}</strong>
        <span class="axis-track" aria-hidden="true"><i style="width:${100*(v??0)/scale}%"></i>${finite(other)?`<b style="left:${Math.min(99,100*other/scale)}%"></b>`:''}</span>
        ${before?`<span class="axis-before">Rif. ${number(other)} ${showDelta?' / Δ '+signed(delta,''):''}</span>`:''}
      </button>`;
    };
    const finding=f=>`<button class="race-issue" data-open="tuning" data-axis="${f.axis}">
      <span>${f.shared?'LOG':TUNING_AXES[f.axis]}</span><span>${esc(f.title)}<small>${esc(f.evidence)}</small></span></button>`;
    const scopeInfo=scope.known===0?'Pause non valutabili · canali incompleti':scope.known<scope.total?'Rilevamento parziale':scope.pauses.length?'Inattività stimata':'Nessuna pausa rilevata';
    const statsList=[
      ['Copertura log',scope.coverage,'%',1,'quality','Tempo senza interruzioni'],
      [auto&&scope.known?'Attività stimata':'Tempo osservato',Math.max(0,stats.duration-stats.gaps),' s',1,'flight',scope.known?metric(scope.idle,' s')+' di pause stimate':'Pause non valutabili'],
      ['Motori ≥ 95%',stats.saturation,'%',1,'telemetry','Tempo al limite'],
      ['Consumo',stats.mah,' mAh',0,'battery',finite(stats.voltageMin)?metric(stats.voltageMin,' V',2)+' min.':'Tensione assente']
    ];
    root.innerHTML=`<section class="race-panel">
      <div class="race-bar"><h2>DEBRIEF ${heat.demo?'/ DEMO':''}</h2><div class="actions">
      <button data-open="garage">${esc(heat.drone?.name||'Garage')}</button>
      <button id="brief-export" class="icon-button" aria-label="Esporta Debrief JSON" title="Esporta Debrief JSON"><i data-lucide="download"></i></button></div></div>
      <div class="race-stats">${statsList.map(([label,value,unit,d,route,detail])=>`<button data-open="${route}"><span>${label}</span><strong>${metric(value,unit,d)}</strong><small>${detail}</small></button>`).join('')}</div>
      <section id="brief-flight" class="flight-strip"><div class="race-bar"><h3>THROTTLE / %</h3>
      <div class="segmented"><button data-scope="active" aria-pressed="${auto}" class="${auto?'active':''}">Attività</button><button data-scope="full" aria-pressed="${!auto}" class="${auto?'':'active'}">Ritaglio intero</button></div></div>
      ${heat.samples.some(p=>finite(p.throttle))?'<canvas role="img" aria-label="Throttle sul ritaglio, pause stimate in ocra"></canvas>':'<p class="race-muted">Throttle assente</p>'}
      <div class="race-bar"><span class="race-muted">${scopeInfo} ${scope.pauses.length?`· ${scope.pauses.length} ${scope.pauses.length===1?(auto?'pausa esclusa':'pausa inclusa'):(auto?'pause escluse':'pause incluse')}`:''}</span><button class="text-button" data-open="telemetry">Telemetria</button></div>
      ${bands.some(b=>b.count)?`<div class="brief-bands" role="group" aria-label="Durata per fascia di throttle medio. Apri PID e filtri">
        ${bands.map(({throttle,count,duration},i)=>`<button data-open="tuning" data-throttle="${throttle}" ${count?'':'disabled'} title="${count} finestre PID">
          <span>${['Basso &lt;35%','Medio 35–&lt;70%','Alto ≥70%'][i]}</span><strong>${number(duration,2)} s</strong>
        </button>`).join('')}
      </div>`:''}
      ${scope.pauses.length?`<details><summary>Intervalli di inattività</summary><p>${scope.pauses.map(([a,b])=>number(a,2)+' - '+number(b,2)+' s').join(' / ')}</p></details>`:''}</section>
      <div class="race-bar"><h2>ANALISI ASSI</h2><label class="field brief-choice">RIFERIMENTO<select id="brief-reference">
        <option value="auto" ${manual===null?'selected':''}>Automatico${candidate?' / '+esc(candidate.heat.name):manual===null?' / nessuna corrispondenza':''}</option>
        <option value="" ${manual===''?'selected':''}>Nessun riferimento</option>
        ${previous.map(h=>`<option value="${h.id}" ${manual===h.id?'selected':''}>${esc(h.name)}</option>`).join('')}</select></label></div>
      ${before?`<div class="brief-match">
        <span>${ok?'REQUISITI TECNICI SUPERATI':'CONFRONTO SOSPESO'} / ${esc(before.heat.name)}</span>
        ${ok?`<label class="race-check"><input id="brief-confirm" type="checkbox" ${confirmed?'checked':''}> Confermo stesso mezzo, percorso e condizioni confrontabili</label>`:`<p>${pair.warnings.map(esc).join(' ')}</p>`}
        ${!heat.drone?'<p class="race-muted">Identità del drone da verificare.</p>':''}
        ${heat.battery!==before.heat.battery?'<p class="race-muted">Batterie indicate differenti.</p>':''}
        <button data-open="pair" class="text-button">Prima / dopo sul ritaglio intero</button>
      </div>`:manual===null?`<p class="race-muted">${previous.length?'Nessuna heat precedente supera i controlli automatici.':'Nessuna heat precedente dello stesso tipo nella sessione.'}</p>`:''}
      <div class="race-axes">${TUNING_AXES.map((name,a)=>`<div class="axis-line"><b>${name}</b>${labels.map((_,k)=>axisButton(a,k)).join('')}</div>`).join('')}</div>
      <p class="race-muted">${model.windows} finestre native / ${number(model.duration)} s · ${metric(model.summaries[0].fs,' Hz',0)}${before?' · Giallo attuale / Ciano riferimento':''}${showDelta?' · Δ attuale meno riferimento':''}</p>
      <div class="brief-bottom">
        <section><div class="race-bar"><h2>INDIZI / ${issues.length}</h2><button class="text-button" data-open="setup">Miglioramenti${auto&&scope.pauses.length?' / ritaglio intero':''}</button></div>
        <p class="brief-priority">${esc(priority.title)}${priority.kind==='trial'&&priority.id!=='saturation'?' / '+TUNING_AXES[priority.axis]:''}</p>
        ${issues.map(finding).join('')}
        ${missing.length?`<details><summary>Dati mancanti e limiti / ${missing.length}</summary>${missing.map(finding).join('')}</details>`:''}</section>
        <section id="brief-quality"><h2>QUALITÀ E CONFIGURAZIONE</h2>
          <dl class="brief-data">${[['Firmware',heat.firmware||'--'],['Parametri letti',model.available],['Copertura nativa',metric(model.coverage,'%')],['Throttle medio',metric(stats.throttle,'%')],['Campioni inclusi',stats.count],['Backup CLI',model.backupCompatible?'Associato':heat.configBackup?'Da verificare':'Assente']].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          ${scope.known!==scope.total?'<p class="race-muted">Per stimare le pause servono throttle, quattro motori e gyro sui tre assi.</p>':''}
          ${heat.warnings.map(w=>`<p class="race-muted">${esc(w)}</p>`).join('')}
          ${heat.drone?`<details><summary>${esc(heat.drone.name)} / Scheda heat</summary>${profileDetails(heat.drone,esc)}</details>`:''}
          <a class="race-help" href="./guida.html#debrief">Metodo e soglie del Debrief</a></section>
      </div></section>`;
    const $=s=>root.querySelector(s);
    const canvas=$('canvas');
    if(canvas){
      observer=new ResizeObserver(()=>drawFlight(canvas,heat,scope));
      observer.observe(canvas);
    }
    function refresh(){
      render();
      open('icons');
    }
    $('#brief-reference').onchange=e=>{manual=e.target.value==='auto'?null:e.target.value;confirmed=false;refresh();};
    if($('#brief-confirm'))$('#brief-confirm').onchange=e=>{confirmed=e.target.checked;refresh();};
    root.querySelectorAll('[data-scope]').forEach(b=>b.onclick=()=>{
      auto=b.dataset.scope==='active';cache.clear();confirmed=false;refresh();
    });
    root.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{
      const route=b.dataset.open;
      if(['quality','flight'].includes(route)){
        $('#brief-'+route).scrollIntoView({block:'center'});
        return;
      }
      open(route,Number(b.dataset.axis||0),before?.heat.id,route==='tuning'&&auto&&scope.pauses.length?scope:null,b.dataset.throttle);
    });
    $('#brief-export').onclick=()=>{
      const data={format:'gnd-debrief',version:1,session:session.name,heat:heat.name,drone:heat.drone??null,
        firmware:heat.firmware,demo:heat.demo,source:heat.source,scope,stats,
        native:{bands,coverage:model.coverage,windows:model.windows,duration:model.duration,available:model.available,
          axes:model.summaries.map(({error,hf,lag,fs},a)=>({axis:TUNING_AXES[a],error,hf,lag,fs}))},
        priority,issues,missing,warnings:heat.warnings,reference:before?{name:before.heat.name,scope:before.scope,
          confirmed:!!showDelta,warnings:pair.warnings,pairs:pair.pairs.map(p=>({...p,delta:showDelta?p.delta:null}))}:null};
      download(JSON.stringify(data,null,2),'debrief-'+heat.name.replace(/[^\w-]/g,'-')+'.json','application/json');
    };
  }
  render();
  return {dispose(){observer?.disconnect();cache.clear();}};
}
