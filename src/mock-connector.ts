import type {Connector,Context,Network,TxStatus} from './contracts.ts';
export class MockConnector implements Connector {
 readonly network:Network={id:'mock-dev',family:'simulation',capabilities:['health','transaction.read']};
 async health(ctx:Context){ctx.signal.throwIfAborted();return {available:true};}
 async readTransaction(ctx:Context,nativeId:string):Promise<TxStatus>{ctx.signal.throwIfAborted();return {nativeId,state:'unknown',nativeState:'SIMULATED_NO_LEDGER',observedAt:new Date().toISOString()};}
}
