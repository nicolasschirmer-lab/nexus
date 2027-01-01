import {readFileSync} from 'node:fs';
import type {Capability} from './contracts.ts';
export type Environment='DEV'|'INT'|'REC'|'PREPROD'|'PROD';
export type NetworkMode='simulation'|'testnet'|'mainnet';
export function environmentPolicy(id:string, networkModes:ReadonlyMap<string,NetworkMode>){
 const config=JSON.parse(readFileSync(new URL('../config/environments.json',import.meta.url),'utf8'));
 if(config.version!==1||!Array.isArray(config.profiles))throw new Error('INVALID_ENVIRONMENT_CONFIG');
 const expected:Record<Environment,string>={DEV:'simulation',INT:'simulation',REC:'testnet',PREPROD:'testnet',PROD:'disabled'};
 if(!Object.hasOwn(expected,id))throw new Error('UNKNOWN_ENVIRONMENT');
 const matches=config.profiles.filter((p:{id:string})=>p.id===id);
 if(matches.length!==1)throw new Error('INVALID_ENVIRONMENT_CONFIG');
 const p=matches[0];if(p.networkMode!==expected[id as Environment]||p.allowMainnet!==false||p.allowSignedSubmission!==false)throw new Error('UNSAFE_ENVIRONMENT_CONFIG');
 const modes=new Map(networkModes);
 return (tenant:string,network:string,capability:Capability)=>Boolean(tenant)&&p.networkMode!=='disabled'&&modes.get(network)===p.networkMode&&(capability==='health'||capability==='transaction.read');
}
