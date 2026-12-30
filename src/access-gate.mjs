export const ACCESS_SALT='gnd-race:';
export const ACCESS_HASH='15b961ff8622f9972dc216ec71e742b28d76e033e785fe359e0feb2d1b7ada4f';
export const ACCESS_STORAGE_KEY='gnd-race-access-v1';

// Pure-JS SHA-256 fallback for plain HTTP contexts where crypto.subtle is unavailable.
export function sha256Fallback(text){
  const bytes=new TextEncoder().encode(text),len=bytes.length,bits=len*8;
  const padded=new Uint8Array(((len+9+63)&~63));
  padded.set(bytes);padded[len]=0x80;
  const view=new DataView(padded.buffer);
  view.setUint32(padded.length-8,Math.floor(bits/0x100000000),false);
  view.setUint32(padded.length-4,bits>>>0,false);
  const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
  const w=new Uint32Array(64);
  const rotr=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let off=0;off<padded.length;off+=64){
    for(let i=0;i<16;i++)w[i]=view.getUint32(off+i*4,false);
    for(let i=16;i<64;i++){
      const s0=rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1=rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for(let i=0;i<64;i++){
      const S1=rotr(e,6)^rotr(e,11)^rotr(e,25);
      const ch=(e&f)^(~e&g);
      const t1=(h+S1+ch+K[i]+w[i])>>>0;
      const S0=rotr(a,2)^rotr(a,13)^rotr(a,22);
      const maj=(a&b)^(a&c)^(b&c);
      const t2=(S0+maj)>>>0;
      h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;
    }
    h0=(h0+a)>>>0;h1=(h1+b)>>>0;h2=(h2+c)>>>0;h3=(h3+d)>>>0;
    h4=(h4+e)>>>0;h5=(h5+f)>>>0;h6=(h6+g)>>>0;h7=(h7+h)>>>0;
  }
  return [h0,h1,h2,h3,h4,h5,h6,h7].map(x=>x.toString(16).padStart(8,'0')).join('');
}

export async function hashPassword(password){
  const payload=ACCESS_SALT+String(password??'');
  if(globalThis.crypto?.subtle){
    const digest=await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(payload));
    return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  }
  return sha256Fallback(payload);
}

export async function verifyPassword(password){
  return (await hashPassword(password))===ACCESS_HASH;
}

export function isUnlocked(storage=globalThis.sessionStorage){
  try{return storage?.getItem(ACCESS_STORAGE_KEY)===ACCESS_HASH;}
  catch{return false;}
}

export function requireAccess(){
  if(isUnlocked()){
    document.documentElement.classList.remove('gnd-locked');
    return Promise.resolve(true);
  }
  document.documentElement.classList.add('gnd-locked');
  return new Promise(resolve=>{
    const overlay=document.createElement('div');
    overlay.id='gnd-access-gate';
    overlay.setAttribute('role','dialog');
    overlay.setAttribute('aria-modal','true');
    overlay.setAttribute('aria-labelledby','gnd-gate-title');
    overlay.innerHTML=`<form class="gnd-gate-card" autocomplete="on">
      <div class="gnd-gate-kicker">C:\\GND\\RACE&gt; ACCESS CONTROL</div>
      <h1 id="gnd-gate-title">ACCESSO RISERVATO</h1>
      <p>Inserisci la password per accedere al tool GND Race Telemetry.</p>
      <label class="gnd-gate-field">PASSWORD<input id="gnd-gate-input" type="password" autocomplete="current-password" required autofocus></label>
      <p id="gnd-gate-error" class="gnd-gate-error" role="alert" aria-live="polite"></p>
      <button type="submit" class="gnd-gate-submit">ACCEDI</button>
    </form>`;
    document.body.append(overlay);
    const form=overlay.querySelector('form'),input=overlay.querySelector('#gnd-gate-input'),error=overlay.querySelector('#gnd-gate-error'),btn=overlay.querySelector('button');
    input.focus();
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      error.textContent='';
      btn.disabled=true;
      try{
        if(await verifyPassword(input.value)){
          try{sessionStorage.setItem(ACCESS_STORAGE_KEY,ACCESS_HASH);}catch{}
          overlay.remove();
          document.documentElement.classList.remove('gnd-locked');
          resolve(true);
          return;
        }
        error.textContent='Password non corretta.';
        input.value='';
        input.focus();
      }catch{
        error.textContent='Verifica non riuscita. Riprova.';
      }finally{
        btn.disabled=false;
      }
    });
  });
}
