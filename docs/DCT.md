# DCT NEXUS — candidat sprint 0

## Organisation cible
packages/contracts : types et schémas de validation ; packages/core : registre, routage, politiques, idempotence ; packages/connectors : adaptateurs par famille ; apps/api : REST ; apps/console : Angular ; tests/contracts : suite commune. Node 24 LTS, TypeScript strict.

## Contrat commun
```ts
type Capability = 'health' | 'transaction.read' | 'transaction.submitSigned' | 'contract.read' | 'token.read' | 'consensus.submit';
type Network = { id: string; family: string; capabilities: readonly Capability[] };
type Context = { tenantId: string; requestId: string; signal: AbortSignal };
type TxStatus = { nativeId: string; state: 'pending'|'confirmed'|'finalized'|'failed'|'unknown'; nativeState: string; observedAt: string };
interface Connector {
  readonly network: Network;
  health(ctx: Context): Promise<{ available: boolean }>;
  readTransaction(ctx: Context, nativeId: string): Promise<TxStatus>;
  submitSigned?(ctx: Context, envelope: Uint8Array): Promise<{ nativeId: string }>;
}
```
Contrats candidats, non compilés. Identité tenant dérivée du contexte authentifié, jamais du corps client. Capacités optionnelles vérifiées avant appel. États normalisés ne remplacent pas la preuve native ; confirmed ne signifie pas finalized. Les opérations spécialisées seront définies dans des interfaces séparées.

## API cible
GET /v1/networks ; GET /v1/networks/{id}/health ; GET /v1/networks/{id}/transactions/{nativeId} ; POST /v1/networks/{id}/transactions avec enveloppe signée encodée et Idempotency-Key. Limites de taille, validation stricte, erreurs structurées et corrélation. 403 refus politique, 409 conflit idempotence, 422 enveloppe invalide ou capacité absente, 503 réseau indisponible. Timeout de soumission : état inconnu, pas de rejeu automatique.

## Persistance
network_config (configuration administrée), tenant_network_policy, submission (tenant, réseau, clé idempotence unique, empreinte, état, identifiant natif), audit_event. Réservation durable avant appel externe ; pas de transaction SQL maintenue pendant RPC. Réconciliation des soumissions incertaines. Aucun secret ou enveloppe signée dans les logs ; politique de rétention à définir. Aucun stockage de clés privées.

## Adaptateurs
EVM : RPC et finalité propre au réseau ; XRPL : ledger validé, identifiants et résultats natifs ; Hedera : reçus, consensus, HTS/HCS via capacités dédiées ; Fabric : identité et endorsement spécifiques, vérifier la faisabilité de soumission externe signée. Corda, Solana, Stellar, Bitcoin en P2. Pas de pont interchaînes.

## Recette minimale
T01 réseau inconnu refusé ; T02 capacité absente refusée ; T03 isolation tenant ; T04 enveloppe invalide ; T05 idempotence même empreinte ; T06 conflit empreinte ; T07 timeout sans rejeu ; T08 réconciliation ; T09 distinction confirmation/finalité ; T10 secrets absents des logs ; T11 annulation et délais ; T12 tests de contrat par adaptateur. Tests simulés puis réseaux de test, jamais de fonds réels. Qualification Sentinelle indépendante obligatoire.

## Limites
Document de conception uniquement. Aucun contrat compilé, adaptateur opérationnel, environnement provisionné ou test exécuté. Les détails SDK et les garanties natives restent à vérifier avant implémentation.
