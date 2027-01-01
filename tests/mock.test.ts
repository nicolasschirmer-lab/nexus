import {test} from 'node:test';
import assert from 'node:assert/strict';
import {MockConnector} from '../src/mock-connector.ts';
test('simulation never claims finality',async()=>{const c=new MockConnector();const ctx={tenantId:'dev',requestId:'1',signal:new AbortController().signal};assert.equal((await c.health(ctx)).available,true);assert.equal((await c.readTransaction(ctx,'example')).state,'unknown');assert.equal('submitSigned' in c,false);});
