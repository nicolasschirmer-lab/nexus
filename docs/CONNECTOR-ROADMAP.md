# Roadmap des connecteurs — extension ADR-001

Priorité P1 : EVM, XRP Ledger (XRPL), Hedera, Hyperledger Fabric. P2 : Corda, Solana, Stellar, Bitcoin (propositions Tech Lead).

XRPL : adaptateur natif, lecture et soumission signée, validation du ledger, paiements et actifs émis selon capacités. Ripple est une entreprise distincte du réseau XRPL.
Hedera : adaptateur natif, statut et reçus, HTS (tokens), HCS (consensus), contrats EVM selon capacités. Ne pas assimiler les services natifs à une API EVM.

Les contrats communs exposent les capacités sans masquer les différences de finalité, de frais, d'identifiants, de signature et de permissions. Tests locaux ou testnet, sans fonds réels ni clés privées dans le dépôt. Chaque connecteur doit être qualifié indépendamment avant activation. Aucun connecteur opérationnel à ce stade.
