export const hardwareFields=[
  ['name','Nome drone','GND Racer 01'],
  ['frame','Telaio','5 pollici'],
  ['motor','Marca e modello motori','Produttore e serie'],
  ['size','Statore','2207'],
  ['kv','KV nominali','1950',100000],
  ['props','Eliche','51466'],
  ['battery','Batteria','6S 1300 mAh'],
  ['weight','Peso in volo / g','615',100000],
  ['fc','Flight controller','F7'],
  ['esc','ESC','60 A'],
  ['poles','Poli motore','14',200]
];

export function snapshot(profile){
  if(profile==null)return null;
  if(typeof profile.id!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(profile.id))throw Error('Identificativo drone non valido.');
  const result={id:profile.id};
  for(const [key,label,,max] of hardwareFields){
    const value=profile[key]??'';
    if(typeof value!=='string'||value.length>100)throw Error(label+' non valido.');
    const clean=value.trim();
    if(max&&clean&&(!Number.isFinite(+clean)||+clean<=0||+clean>max||
      key==='poles'&&(!Number.isInteger(+clean)||+clean%2)))throw Error('Controlla il campo '+label+'.');
    result[key]=max&&clean?String(+clean):clean;
  }
  if(!result.name)throw Error('Inserisci il nome del drone.');
  return result;
}

export function sameHardware(a,b){
  if(!a||!b)return !a&&!b;
  return a.id===b.id&&hardwareFields.every(([key])=>key==='name'||a[key]===b[key]);
}

const storageKey='gnd-garage-v1';
export function readGarage(storage){
  const value=JSON.parse(storage.getItem(storageKey)||'{"profiles":[]}');
  const profiles=value.profiles.map(snapshot);
  if(new Set(profiles.map(p=>p.id)).size!==profiles.length)throw Error('Identificativi duplicati.');
  return {profiles,active:profiles.some(p=>p.id===value.active)?value.active:''};
}
export function saveGarage(storage,profiles,active){
  const next={profiles:profiles.map(snapshot),active};
  try{storage.setItem(storageKey,JSON.stringify(next));}
  catch{throw Error('Garage non salvato. Verifica spazio e permessi del browser.');}
  return next;
}

export function profileOptions(garage,esc,keep=false){
  return `<label class="field wide">DRONE / GARAGE<select name="drone">
    ${keep?'<option value="keep" selected>Mantieni scheda della heat</option>':''}
    <option value="">Nessun drone</option>
    ${garage.profiles.map(p=>`<option value="${p.id}" ${!keep&&p.id===garage.active?'selected':''}>${esc(p.name)}${p.id===garage.active?' / attivo':''}</option>`).join('')}
  </select></label>`;
}

export function profileDetails(p,esc){
  if(!p)return '';
  return `<dl class="quad-details">${hardwareFields.slice(1).map(([k,label])=>`<div><dt>${label}</dt><dd>${esc(p[k]||'--')}</dd></div>`).join('')}</dl>`;
}

export function renderGarage(root,{garage,heat,esc,openDialog,update,editHeat,toast}){
  const {profiles,active}=garage;
  const icon=(action,label,name,id)=>`<button class="icon-button" data-quad="${action}" data-id="${id}" aria-label="${label}" title="${label}"><i data-lucide="${name}"></i></button>`;
  root.innerHTML=`<section class="race-panel">
    <div class="race-bar"><h2>GARAGE / ${profiles.length} ${profiles.length===1?'DRONE':'DRONI'}</h2>
      <button class="primary" data-quad="create"><i data-lucide="plus"></i> Nuovo drone</button></div>
    ${heat?`<div class="quad-linked"><div><h3>SCHEDA HEAT / ${esc(heat.name)}</h3>
      <strong>${esc(heat.drone?.name||'Nessun drone associato')}</strong></div>
      <button data-quad="link"><i data-lucide="pencil"></i> ${heat.drone?'Cambia':'Associa'} drone</button>
      ${heat.drone?`<details><summary>Configurazione salvata</summary>${profileDetails(heat.drone,esc)}
      <button data-quad="recover">Crea drone da questa scheda</button></details>`:''}</div>`:''}
    <div class="race-bar"><h3>PROFILI SUL DISPOSITIVO</h3>${active?'<button data-quad="clear">Disattiva selezione automatica</button>':''}</div>
    ${profiles.length?'':'<p class="race-muted">Garage vuoto</p>'}
    ${profiles.map(p=>`<article class="quad-profile">
      <div class="race-bar"><strong>${esc(p.name)}</strong><div class="actions">
      ${p.id===active?'<span class="race-flag">ATTIVO PER I NUOVI VOLI</span>':`<button data-quad="activate" data-id="${p.id}">Usa per i nuovi voli</button>`}
      ${icon('edit','Modifica drone','pencil',p.id)}${icon('delete','Elimina drone','trash-2',p.id)}</div></div>
      ${profileDetails(p,esc)}</article>`).join('')}
    <a class="race-help" href="./guida.html#garage">Guida al Garage</a></section>`;
  root.querySelectorAll('[data-quad]').forEach(button=>button.onclick=()=>{
    const {quad,id}=button.dataset,p=profiles.find(x=>x.id===id);
    if(quad==='link')return editHeat(heat.id);
    if(quad==='activate'||quad==='clear'){
      try{update(profiles,p?.id||'');}catch(e){toast(e.message);}
      return;
    }
    if(quad==='delete')return openDialog('ELIMINA DRONE',`<p>Eliminare ${esc(p.name)} dal Garage? Le schede delle heat restano in archivio.</p>`,
      ()=>update(profiles.filter(x=>x.id!==id),id===active?'':active),{submit:'Elimina'});
    const base=quad==='recover'?heat.drone:p;
    openDialog(p?'MODIFICA DRONE':'NUOVO DRONE',`<div class="form-grid">
      ${hardwareFields.map(([key,label,example,max])=>`<label class="field ${key==='name'?'wide':''}">${label}
        <input name="${key}" placeholder="${example}" value="${esc(base?.[key])}" ${key==='name'?'required':''}
          ${max?`type="number" step="${key==='poles'?2:'any'}" min="${key==='poles'?2:0.01}" max="${max}"`:'maxlength="100"'}></label>`).join('')}
      <label class="race-check wide"><input name="active" type="checkbox" ${p?p.id===active?'checked':'':!active?'checked':''}> Usa per i nuovi voli</label>
      </div><p class="note">Le heat salvate conservano la propria scheda.</p>`,data=>{
        const recoverId=quad==='recover'&&!profiles.some(x=>x.id===base.id)?base.id:null;
        const profile=snapshot({...Object.fromEntries(data),id:p?.id||recoverId||crypto.randomUUID()});
        if(profiles.some(x=>x.id!==profile.id&&x.name.toLowerCase()===profile.name.toLowerCase()))throw Error('Esiste già un drone con questo nome.');
        update(p?profiles.map(x=>x.id===id?profile:x):[...profiles,profile],data.has('active')?profile.id:active===id?'':active);
      });
  });
}
