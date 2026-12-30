import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';

async function fixture(run,{license=true}={}){
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'gnd-export-test-'));
  try{
    for(const dir of ['.github','src','vendor','tests','scripts','dist'])await fs.mkdir(path.join(root,dir));
    for(const name of ['build.mjs','server.mjs','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','README.md','GITHUB_PAGES.md',...(license?['LICENSE']:[])])await fs.writeFile(path.join(root,name),'test fixture');
    for(const name of ['export-pages.mjs','zip.mjs'])await fs.copyFile(new URL(`../scripts/${name}`,import.meta.url),path.join(root,'scripts',name));
    await run(root);
  }finally{
    if(path.dirname(root)===path.resolve(os.tmpdir())&&path.basename(root).startsWith('gnd-export-test-'))await fs.rm(root,{recursive:true,force:true});
  }
}

test('source packaging succeeds when a browser upload omitted .gitignore',async()=>{
  await fixture(async root=>{
    const result=spawnSync(process.execPath,['scripts/export-pages.mjs','--sources-only'],{cwd:root,encoding:'utf8',windowsHide:true});
    assert.equal(result.status,0,result.stderr);
    assert.ok((await fs.stat(path.join(root,'dist/source.zip'))).size>0);
  });
});

test('source packaging still rejects missing required files',async()=>{
  await fixture(async root=>{
    const result=spawnSync(process.execPath,['scripts/export-pages.mjs','--sources-only'],{cwd:root,encoding:'utf8',windowsHide:true});
    assert.notEqual(result.status,0);
    assert.match(result.stderr,/ENOENT/);
    assert.match(result.stderr,/LICENSE/);
    await assert.rejects(fs.stat(path.join(root,'dist/source.zip')),{code:'ENOENT'});
  },{license:false});
});
