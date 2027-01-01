# Architecture NEXUS — candidat sprint 0

## ADR-001 — Monolithe modulaire et adaptateurs
Statut : décision Tech Lead, qualification en attente. Node.js 24 LTS et TypeScript strict ; Angular pour la console. Préférer un monolithe modulaire aux microservices prématurés. Les adaptateurs isolent les SDK et les capacités propres aux réseaux.

## Composants
API REST/OpenAPI -> authentification et autorisation -> registre des réseaux -> service de routage -> adaptateur -> RPC ou service réseau. Audit et idempotence via PostgreSQL ; télémétrie OpenTelemetry vers Argos. Console Angular sans accès direct aux RPC. Citadelle fournit identité et isolation ; Sentinelle qualifie indépendamment ; BA Banking Assistant conserve le registre des exigences.

## Contrats
Chaque réseau possède un identifiant stable, une famille, des capacités explicites et une configuration administrée. Opérations initiales : état réseau, lecture de transaction, soumission d'enveloppe déjà signée, statut et finalité native. Capacités absentes refusées explicitement. Les identifiants de transaction et états natifs sont conservés. Aucun pont ni échange automatique interchaînes. Aucune clé privée stockée.

## Sécurité
Refus par défaut, séparation tenant/réseau, secrets hors dépôt, endpoints RPC autorisés administrativement (protection SSRF), limites de taille et débit, journal sans secrets. Soumission idempotente par tenant/réseau et empreinte de requête ; résultat incertain réconcilié avant toute nouvelle soumission. Pas de garantie exactly-once. Pas de réseau principal activé par défaut.

## Environnements cibles
DEV local, INT automatisé, REC fonctionnel, PREPROD, PROD. Configurations, identités et secrets distincts ; testnets ou réseaux simulés avant production. Promotion d'un artefact immuable avec preuves et approbations. Aucun environnement distant provisionné à ce stade.

## Qualification
Tests de contrat communs et spécifiques, simulation des erreurs RPC, isolation tenant, rejeu, réorganisation et finalité, délais et indisponibilité. Tests EVM sur réseau local avant testnet. Pas de fusion ou déploiement sans qualification indépendante. Risques ouverts : divergences de finalité, coût RPC, licences SDK, disponibilité des réseaux et intégration Citadelle.
