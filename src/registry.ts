import type {Capability, Connector, Context} from './contracts.ts';
export class Registry {
 private readonly entries = new Map<string,Connector>();
 private readonly allowed:(tenant:string,network:string,capability:Capability)=>boolean;
 constructor(allowed:(tenant:string,network:string,capability:Capability)=>boolean) { this.allowed=allowed; }
 register(connector:Connector):void {
  const id=connector.network.id;
  if(!/^[a-z0-9][a-z0-9-]{0,62}$/.test(id)||this.entries.has(id)) throw new Error('INVALID_OR_DUPLICATE_NETWORK');
  this.entries.set(id,connector);
 }
 resolve(ctx:Context,id:string,capability:Capability):Connector {
  ctx.signal.throwIfAborted();
  if(!ctx.tenantId||!this.allowed(ctx.tenantId,id,capability)) throw new Error('FORBIDDEN');
  const connector=this.entries.get(id);
  if(!connector) throw new Error('UNKNOWN_NETWORK');
  if(!connector.network.capabilities.includes(capability)) throw new Error('UNSUPPORTED_CAPABILITY');
  if(capability==='transaction.submitSigned'&&!connector.submitSigned) throw new Error('UNSUPPORTED_CAPABILITY');
  return connector;
 }
}
