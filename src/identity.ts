import {createRemoteJWKSet,jwtVerify,type JWTVerifyGetKey} from 'jose';
export function createOidcAuthenticator(config:{issuer:string;audience:string;jwksUri:string}){
 const issuer=new URL(config.issuer);const jwks=new URL(config.jwksUri);
 if(issuer.protocol!=='https:'||jwks.protocol!=='https:'||issuer.origin!==jwks.origin||!config.audience||issuer.username||issuer.password||jwks.username||jwks.password)throw new Error('INVALID_IDENTITY_CONFIG');
 const keys=createRemoteJWKSet(jwks,{timeoutDuration:3000});
 return createTokenVerifier(config,keys);
}
export function createTokenVerifier(config:{issuer:string;audience:string},keys:JWTVerifyGetKey){
 return async(authorization:string|undefined):Promise<string|null>=>{
 const match=/^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/.exec(authorization??'');if(!match||match[1].length>16384)return null;
 try{const {payload}=await jwtVerify(match[1],keys,{issuer:config.issuer,audience:config.audience,algorithms:['RS256','ES256'],requiredClaims:['exp','sub','tenant_id']});return typeof payload.tenant_id==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(payload.tenant_id)&&typeof payload.sub==='string'&&payload.sub.length>0?payload.tenant_id:null;}catch{return null;}
 };
}
