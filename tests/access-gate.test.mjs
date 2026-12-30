import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {ACCESS_SALT,ACCESS_HASH,ACCESS_STORAGE_KEY,sha256Fallback,hashPassword,verifyPassword,isUnlocked} from '../src/access-gate.mjs';

test('pure-JS SHA-256 fallback matches Node crypto across inputs',()=>{
  for(const sample of ['','abc',ACCESS_SALT+'sample-pass','a'.repeat(120)]){
    const expected=crypto.createHash('sha256').update(sample).digest('hex');
    assert.equal(sha256Fallback(sample),expected);
  }
});

test('access gate hashes with salt and rejects invalid passwords',async()=>{
  assert.match(ACCESS_HASH,/^[a-f0-9]{64}$/);
  const expected=crypto.createHash('sha256').update(ACCESS_SALT+'demo-check').digest('hex');
  assert.equal(await hashPassword('demo-check'),expected);
  assert.equal(await verifyPassword('wrong'),false);
  assert.equal(await verifyPassword(''),false);
});

test('isUnlocked checks sessionStorage token and handles storage errors safely',()=>{
  const map=new Map();
  const storage={getItem:k=>map.get(k)??null};
  assert.equal(isUnlocked(storage),false);
  map.set(ACCESS_STORAGE_KEY,'wrong');
  assert.equal(isUnlocked(storage),false);
  map.set(ACCESS_STORAGE_KEY,ACCESS_HASH);
  assert.equal(isUnlocked(storage),true);
  assert.equal(isUnlocked({getItem(){throw Error('blocked');}}),false);
});
