import {inspectCSV,parseCSV,parseBBL} from './import-core.mjs';
import {fingerprint} from './flight-analysis.mjs';
self.onmessage=async event=>{const {file,mode,options}=event.data;try{
  if(file.size>64*1024*1024)throw Error('File troppo grande: massimo 64 MB.');
  if(mode==='inspect'){const {csv,...info}=inspectCSV(await file.text());self.postMessage({ok:true,result:info});}
  else if(mode==='csv'){
    const heat=parseCSV(await file.text(),options,file.name);
    heat.fingerprint=await fingerprint(await file.arrayBuffer(),options);
    self.postMessage({ok:true,result:{heats:[heat],errors:[]}});
  }else{
    const segments=[];
    const result=parseBBL(await file.arrayBuffer(),file.name,(heat,bytes)=>segments.push([heat,bytes]));
    for(const [heat,bytes] of segments)heat.fingerprint=await fingerprint(bytes);
    self.postMessage({ok:true,result});
  }
}catch(e){self.postMessage({ok:false,error:String(e.message||e)})}};
