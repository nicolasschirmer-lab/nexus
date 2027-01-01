export function createRpcPolicy(approvedEndpoints:readonly string[]){
 function normalize(raw:string){const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password||u.hash||u.search||u.port&&u.port!=='443')throw new Error('UNSAFE_RPC_ENDPOINT');return u.href;}
 const allowed=new Set(approvedEndpoints.map(normalize));
 return (raw:string)=>{const endpoint=normalize(raw);if(!allowed.has(endpoint))throw new Error('RPC_ENDPOINT_NOT_APPROVED');return endpoint;};
}
export interface SecretProvider { read(reference:string):Promise<string|undefined>; }
export async function requireSecret(provider:SecretProvider,reference:string){if(!/^[A-Za-z0-9][A-Za-z0-9/_-]{0,127}$/.test(reference)||reference.split('/').some(s=>!s))throw new Error('INVALID_SECRET_REFERENCE');let value:string|undefined;try{value=await provider.read(reference);}catch{throw new Error('SECRET_UNAVAILABLE');}if(!value)throw new Error('SECRET_UNAVAILABLE');return value;}
