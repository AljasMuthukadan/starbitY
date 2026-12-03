import {test} from 'node:test';
import assert from 'node:assert/strict';
import {publicationChecks} from './publication-config.mjs';
const ready={SITE_URL:'https://starbity-studio.org',CONTACT_EMAIL:'support@starbity-studio.org',HOSTING_PROVIDER:'Chosen host',HOSTING_PRIVACY_URL:'https://hosting-provider.org/privacy',HOSTING_DATA_RETENTION:'Access logs are handled according to the selected provider settings reviewed for this deployment.',SITE_PUBLIC:'true'};
test('one public inbox can cover all contact roles after the actual hosting review',()=>{
 assert.equal(publicationChecks(ready).filter(([,pass])=>!pass).length,0);
});
test('a domain and email alone cannot publish the unfinished privacy policy',()=>{
 const values={...ready,HOSTING_DATA_RETENTION:'Pending'};
 assert.equal(publicationChecks(values).find(([label])=>label==='Reviewed hosting retention description')[1],false);
});
test('placeholder, private preview and credential-bearing domains cannot pass',()=>{
 for(const SITE_URL of ['https://example.com','https://localhost','https://[::1]','https://192.168.1.2','https://preview.localhost','https://publisher.invalid','https://user:password@studio.org','https://studio.org/game/'])assert.equal(publicationChecks({...ready,SITE_URL})[0][1],false,SITE_URL);
});
