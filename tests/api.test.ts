import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {Registry} from '../src/registry.ts';
import {MockConnector} from '../src/mock-connector.ts';
import {createApi} from '../src/api.ts';
test('health API authenticates and enforces tenant policy',async()=>{const r=new Registry(t=>t==='allowed');r.register(new MockConnector());const s=createApi(r,async a=>a==='Bearer test-allowed'?'allowed':a==='Bearer test-denied'?'denied':null);s.listen(0,'127.0.0.1');await once(s,'listening');try{const addr=s.address();assert.ok(addr&&typeof addr!=='string');const url=`http://127.0.0.1:${addr.port}/v1/networks/mock-dev/health`;assert.equal((await fetch(url)).status,401);assert.equal((await fetch(url,{headers:{authorization:'Bearer test-denied'}})).status,403);assert.equal((await fetch(url,{headers:{authorization:'Bearer test-allowed'}})).status,200);}finally{await new Promise<void>((resolve,reject)=>s.close(e=>e?reject(e):resolve()));}});
