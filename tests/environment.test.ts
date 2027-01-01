import {test} from 'node:test';
import assert from 'node:assert/strict';
import {environmentPolicy} from '../src/environment.ts';
const modes=new Map([['mock','simulation'],['test','testnet'],['real','mainnet']] as const);
test('DEV permits only simulated read operations',()=>{const p=environmentPolicy('DEV',modes);assert.equal(p('t','mock','health'),true);assert.equal(p('t','mock','transaction.submitSigned'),false);assert.equal(p('t','real','health'),false);assert.equal(p('t','unknown','health'),false)});
test('REC permits testnet reads only',()=>{const p=environmentPolicy('REC',modes);assert.equal(p('t','test','transaction.read'),true);assert.equal(p('t','mock','health'),false);assert.equal(p('t','test','consensus.submit'),false)});
test('PROD and unknown profiles fail closed',()=>{assert.equal(environmentPolicy('PROD',modes)('t','test','health'),false);assert.throws(()=>environmentPolicy('UNKNOWN',modes),/UNKNOWN_ENVIRONMENT/)});
