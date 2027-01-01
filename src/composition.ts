import {Registry} from './registry.ts';
import {environmentPolicy} from './environment.ts';
import {MockConnector} from './mock-connector.ts';
import {createApi} from './api.ts';
import type {Capability} from './contracts.ts';
export function createRuntime(environment:string,authenticate:(authorization:string|undefined)=>Promise<string|null>,authorize:(tenant:string,network:string,capability:Capability)=>boolean){
 const envPolicy=environmentPolicy(environment,new Map([['mock-dev','simulation']]));
 const registry=new Registry((tenant,network,capability)=>envPolicy(tenant,network,capability)&&authorize(tenant,network,capability));
 if(environment==='DEV'||environment==='INT')registry.register(new MockConnector());
 return createApi(registry,authenticate);
}
