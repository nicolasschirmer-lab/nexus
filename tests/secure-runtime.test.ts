import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createSecureRuntime} from '../src/secure-runtime.ts';
const config={environment:'DEV',identity:{issuer:'https://identity.example.invalid',audience:'nexus',jwksUri:'https://identity.example.invalid/jwks'}};
test('secure runtime rejects missing identity before authorization',async()=>{let calls=0;const s=createSecureRuntime(config,()=>{calls++;return true});s.listen(0,'127.0.0.1');await once(s,'listening');try{const a=s.address();assert.ok(a&&typeof a!=='string');assert.equal((await fetch(`http://127.0.0.1:${a.port}/v1/networks/mock-dev/health`)).status,401);assert.equal(calls,0);}finally{await new Promise<void>((resolve,reject)=>s.close(e=>e?reject(e):resolve()));}});
test('secure runtime rejects insecure identity configuration',()=>assert.throws(()=>createSecureRuntime({...config,identity:{...config.identity,jwksUri:'http://identity.example.invalid/jwks'}},()=>true)));
