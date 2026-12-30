import test from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {bbl} from './flight-fixture.mjs';
import {analyze,importChoices} from '../src/flight-analysis.mjs';
import {validateSession} from '../src/model.mjs';

test('Blackbox worker decodes two flights, isolates segments, and retains per-flight fingerprints after restore',async()=>{
  const bundle=await build({entryPoints:['src/import-worker.mjs'],bundle:true,format:'iife',platform:'browser',write:false,
    define:{'process.env.NODE_ENV':'"production"',__VUE_OPTIONS_API__:'false',__VUE_PROD_DEVTOOLS__:'false',__VUE_PROD_HYDRATION_MISMATCH_DETAILS__:'false'}});
  let response;
  const worker={postMessage:r=>{response=r;}};
  new Function('self',bundle.outputFiles[0].text)(worker);
  const a=bbl(false),b=bbl(true);
  async function decode(data,name){
    await worker.onmessage({data:{file:new File([data],name),mode:'bbl'}});
    assert.equal(response.ok,true,response.error);
    return response.result.heats;
  }
  const flights=await decode(Buffer.concat([a,b]),'race.bbl');
  assert.equal(flights.length,2);
  assert.notEqual(flights[0].name,flights[1].name);
  assert.notEqual(flights[0].fingerprint,flights[1].fingerprint);
  const report=analyze(flights[0],flights[0].tuning);
  assert.equal(report.scope.pauses.length,2);
  assert.equal(report.model.windows,4);
  assert.equal(report.model.summaries.length,3);
  assert.equal(report.model.supported,true);
  const restored=validateSession({format:'gnd-race',version:5,session:{name:'race',heats:flights}});
  const duplicate=await decode(b,'different-name.bbl');
  assert.ok(importChoices(duplicate,[restored])[0].duplicate);
});
