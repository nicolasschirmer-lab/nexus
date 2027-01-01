# Sécurité NEXUS — cible

Citadelle est le fournisseur d'identité et d'habilitations cible. NEXUS vérifie signature, émetteur, audience, expiration et identité du tenant via une bibliothèque OIDC éprouvée. Refus par défaut en cas d'échec. Ne jamais accepter un tenant fourni par un en-tête non authentifié. Autorisation par tenant, réseau et capacité, combinée aux restrictions d'environnement.

Secrets : coffre externe par environnement, rotation, privilèges minimaux, aucune clé privée blockchain dans NEXUS, aucun secret dans Git ou les journaux. Endpoints RPC administrés et autorisés explicitement ; contrôle SSRF et restrictions réseau avant activation des connecteurs réels.

Critères de recette : jeton expiré, signature invalide, audience incorrecte, tenant absent, refus intertenant, indisponibilité du fournisseur, absence de secrets dans les logs. Ces contrôles OIDC sont des exigences, pas des fonctionnalités implémentées. Aucun mainnet ni soumission signée activés.
