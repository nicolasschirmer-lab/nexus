export type Capability = 'health' | 'transaction.read' | 'transaction.submitSigned' | 'contract.read' | 'token.read' | 'consensus.submit';
export type Network = Readonly<{id:string; family:string; capabilities:readonly Capability[]}>;
export type Context = Readonly<{tenantId:string; requestId:string; signal:AbortSignal}>;
export type TxStatus = {nativeId:string; state:'pending'|'confirmed'|'finalized'|'failed'|'unknown'; nativeState:string; observedAt:string};
export interface Connector { readonly network:Network; health(ctx:Context):Promise<{available:boolean}>; readTransaction(ctx:Context,nativeId:string):Promise<TxStatus>; submitSigned?(ctx:Context,envelope:Uint8Array):Promise<{nativeId:string}>; }
