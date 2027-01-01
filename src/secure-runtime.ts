import {createRuntime} from './composition.ts';
import {createOidcAuthenticator} from './identity.ts';
import type {Capability} from './contracts.ts';
export function createSecureRuntime(config:{environment:string;identity:{issuer:string;audience:string;jwksUri:string}},authorize:(tenant:string,network:string,capability:Capability)=>boolean){
 if(typeof authorize!=='function')throw new Error('AUTHORIZATION_POLICY_REQUIRED');
 const authenticate=createOidcAuthenticator(config.identity);
 return createRuntime(config.environment,authenticate,authorize);
}
