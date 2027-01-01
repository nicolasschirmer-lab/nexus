import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createOidcAuthenticator} from '../src/identity.ts';
const config={issuer:'https://identity.example.invalid',audience:'nexus',jwksUri:'https://identity.example.invalid/jwks'};
test('reject insecure and cross-origin identity configuration',()=>{assert.throws(()=>createOidcAuthenticator({...config,jwksUri:'http://identity.example.invalid/jwks'}));assert.throws(()=>createOidcAuthenticator({...config,jwksUri:'https://other.example.invalid/jwks'}));assert.throws(()=>createOidcAuthenticator({...config,audience:''}));});
test('reject absent and malformed bearer tokens without network access',async()=>{const auth=createOidcAuthenticator(config);for(const token of [undefined,'','Basic abc','Bearer abc','Bearer a.b.c extra','Bearer '+ 'a'.repeat(17000)+'.b.c'])assert.equal(await auth(token),null);});
