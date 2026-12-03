import {readFileSync} from 'node:fs';
import {economics,gate} from './policy.mjs';
const defaults=JSON.parse(readFileSync(new URL('./policy.json',import.meta.url),'utf8'));
const groups={
  "openai": [
    "OPENAI_API_KEY",
    "OPENAI_MODEL"
  ],
  "facebook": [
    "META_GRAPH_VERSION",
    "META_PAGE_ID",
    "META_PAGE_ACCESS_TOKEN"
  ],
  "instagram": [
    "INSTAGRAM_GRAPH_VERSION",
    "INSTAGRAM_ACCOUNT_ID",
    "INSTAGRAM_ACCESS_TOKEN"
  ],
  "gsc": [
    "GOOGLE_APPLICATION_CREDENTIALS",
    "GSC_SITE_URL"
  ],
  "ga4": [
    "GOOGLE_APPLICATION_CREDENTIALS",
    "GA4_PROPERTY_ID"
  ],
  "gbp": [
    "GBP_LOCATION_RESOURCE",
    "GOOGLE_OAUTH_CLIENT_ID",
    "GOOGLE_OAUTH_CLIENT_SECRET",
    "GOOGLE_OAUTH_REFRESH_TOKEN"
  ],
  "ads": [
    "GOOGLE_ADS_CUSTOMER_ID",
    "GOOGLE_ADS_CLOUD_PROJECT_ID",
    "GOOGLE_OAUTH_CLIENT_ID",
    "GOOGLE_OAUTH_CLIENT_SECRET",
    "GOOGLE_OAUTH_REFRESH_TOKEN"
  ]
};
if(process.argv.includes('--test')){
const test=()=>{
 const eq=(a,b)=>{if(a!==b)throw Error("Expected "+b+" got "+a)};
 eq(economics({}).ready,false);
 eq(economics({incrementalNetRevenueMinor:2000000,incrementalVariableCostMinor:1000000,advertisingMinor:500000,aiMinor:100000,hostingMinor:100000,laborMinor:50000,otherMinor:0,method:"adjusted_baseline"}).incrementalProfitMinor,250000);
 eq(economics({incrementalNetRevenueMinor:0,incrementalVariableCostMinor:0,advertisingMinor:-1,aiMinor:0,hostingMinor:0,laborMinor:0,otherMinor:0,method:"adjusted_baseline"}).ready,false);
 eq(gate(defaults,{kind:"publish",channel:"facebook"}).allow,false);
 eq(gate(defaults,{kind:"paid_change",channel:"google_ads"}).allow,false);
 eq(gate(defaults,{kind:"draft"}).allow,true);
 eq(gate({...defaults,killSwitch:true},{kind:"draft"}).allow,false);
 const approved={kind:"publish",channel:"facebook",approved:true,factsVerified:true,rightsVerified:true,duplicate:false};
 eq(gate({...defaults,mode:"APPROVAL"},approved).allow,true);
 eq(gate({...defaults,mode:"APPROVAL"},{...approved,duplicate:true}).allow,false);
 eq(gate({...defaults,mode:"APPROVAL"},{...approved,kind:"paid_change",channel:"google_ads"}).allow,false);
 eq(gate({...defaults,mode:"APPROVAL"},{...approved,channel:"unknown"}).allow,false);
 return 11;
};console.log(test()+' policy/economics checks OK');
}else{
console.log('LOTOS v0: readiness only; no network, no publishing, no spend');
for(const [group,keys] of Object.entries(groups)){const missing=keys.filter(key=>!process.env[key]?.trim());console.log(group+': '+(missing.length?'MISSING '+missing.join(', '):'PRESENT (not authenticated)'));}
console.log('Policy: '+defaults.mode+'; paid execution disabled');
}
