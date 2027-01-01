import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
@Component({selector:'nexus-root',standalone:true,template:`<main><h1>NEXUS</h1><p>Distributed Ledger Gateway — console de développement</p><p role="status">Aucune connexion API configurée. Aucun réseau actif.</p><h2>Connecteurs planifiés</h2><ul>@for (network of networks; track network) {<li>{{network}} — non connecté</li>}</ul></main>`,styles:[`main{font-family:system-ui;max-width:70rem;margin:2rem auto;padding:1rem}li{padding:.5rem}`]})
class App { readonly networks=['Ethereum / EVM','XRP Ledger','Hedera','Hyperledger Fabric','Corda','Solana','Stellar','Bitcoin']; }
bootstrapApplication(App).catch(console.error);
