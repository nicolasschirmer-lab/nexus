import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createRuntime} from '../src/composition.ts';
async function status(env:string,allowed:boolean){const s=createRuntime(env,async()=> 'tenant',()=>allowed);s.listen(0,'127.0.0.1');await once(s,'listening');try{const a=s.address();assert.ok(a&&typeof a!=='string');return (await fetch(`http://127.0.0.1:${a.port}/v1/networks/mock-dev/health`)).status;}finally{await new Promise<void>((resolve,reject)=>s.close(e=>e?reject(e):resolve()));}}
test('runtime combines environment and tenant policy',async()=>{assert.equal(await status('DEV',true),200);assert.equal(await status('DEV',false),403);assert.equal(await status('REC',true),403);assert.equal(await status('PROD',true),403);});
