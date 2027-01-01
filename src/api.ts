import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import type {Registry} from './registry.ts';
export function createApi(registry:Registry, authenticate:(authorization:string|undefined)=>Promise<string|null>){
 return createServer(async(req,res)=>{
 const requestId=randomUUID();const send=(status:number,body:unknown)=>{res.writeHead(status,{'content-type':'application/json','cache-control':'no-store','x-request-id':requestId});res.end(JSON.stringify(body));};
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),5000);res.on('close',()=>controller.abort());
 try {
 if(req.method!=='GET'){send(405,{error:'METHOD_NOT_ALLOWED'});return;}
 const match=/^\/v1\/networks\/([a-z0-9][a-z0-9-]{0,62})\/health$/.exec(req.url??'');
 if(!match){send(404,{error:'NOT_FOUND'});return;}
 const tenantId=await authenticate(req.headers.authorization);if(!tenantId){send(401,{error:'UNAUTHENTICATED'});return;}
 const ctx={tenantId,requestId,signal:controller.signal};const connector=registry.resolve(ctx,match[1],'health');const result=await connector.health(ctx);controller.signal.throwIfAborted();send(result.available?200:503,result);
 }catch(e){const code=e instanceof Error?e.message:'';const status=code==='FORBIDDEN'?403:code==='UNKNOWN_NETWORK'?404:code==='UNSUPPORTED_CAPABILITY'?422:503;send(status,{error:status===503?'SERVICE_UNAVAILABLE':code});}finally{clearTimeout(timeout);}
 });
}
