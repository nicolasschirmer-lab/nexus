# NEXUS — Distributed Ledger Gateway

Projet de passerelle multiblockchain indépendante, à API unifiée et connecteurs interchangeables.

## Périmètre cible
Lecture, soumission de transactions signées, suivi de finalité et appels de contrats selon les capacités de chaque réseau. Aucun stockage de clés privées dans le socle initial. Aucun transfert interchaînes automatique ni garantie de finalité uniforme.

## Architecture proposée
Node.js 24 LTS / TypeScript, REST / OpenAPI, console Angular, PostgreSQL pour audit, Docker, OpenTelemetry. Connecteurs EVM en premier, puis Fabric, Corda et Solana selon faisabilité. Citadelle pour habilitations, Argos pour supervision, Sentinelle pour qualification indépendante, BA Banking Assistant pour registre.

## Sprint 0
- NEX-001 Initialisation du dépôt
- NEX-002 Architecture et ADR
- NEX-003 DCT et contrats de connecteurs
- NEX-004 Socle TypeScript et Angular
- NEX-005 Environnements et CI/CD
- NEX-006 Sécurité et gestion des secrets
- NEX-007 Tests et profil Sentinelle
- NEX-008 Registre BA Banking Assistant
- NEX-009 Qualification du socle

Aucun connecteur opérationnel à ce stade. Pas de fusion ni déploiement sans qualification indépendante. Licence à arbitrer avant distribution.
