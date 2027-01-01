# Environnements NEXUS

DEV : simulation locale. INT : simulation et CI. REC : recette sur testnet après autorisation. PREPROD : répétition sur testnet isolé. PROD : réseaux désactivés par défaut.

Les cinq profils sont déclaratifs, non provisionnés et non encore appliqués par le runtime. Soumission signée et mainnet désactivés partout. Identités, secrets, bases et endpoints séparés. Aucun secret dans Git. Promotion du même artefact identifié par digest, avec preuves CI et qualification Sentinelle ; approbation explicite avant production. Les environnements GitHub et infrastructures restent à créer. Le verrouillage des dépendances Angular et les contrôles d'intégrité des artefacts restent à réaliser.
