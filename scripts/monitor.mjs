import assert from 'node:assert/strict';
const portals=[
 {key:'care',origin:'https://cvecararuma-support.darkotosic1986.workers.dev',required:['/','/alat/','/nega-buketa/','/ruze-u-vazi/','/cvetna-kutija/','/o-portalu/']},
 {key:'gift',origin:'https://cvecararuma-support-gift.darkotosic1986.workers.dev',required:['/','/alat/','/rodjendan/','/godisnjica/','/poslovni-poklon/','/o-portalu/']}
];
const extractLocs=xml=>[...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m=>m[1]);
function inspectPage(html,headers,expected,indexable){
 const errors=[];
 if(!html.includes('<link rel="canonical" href="'+expected+'"'))errors.push('canonical');
 const noindex=/\bnoindex\b/i.test(headers.get('x-robots-tag')||'')||/<meta name="robots" content="[^"]*noindex/i.test(html);
 if(noindex===indexable)errors.push('indexability');
 for(const name of ['content-security-policy','strict-transport-security','x-content-type-options','x-frame-options'])if(!headers.get(name))errors.push('missing '+name);
 if(!/<h1(?:\s|>)/i.test(html))errors.push('missing H1');
 if(!/<title>[^<]+<\/title>/i.test(html))errors.push('missing title');
 return errors;
}
if(process.argv.includes('--test')){
 const h=new Headers({'content-security-policy':"default-src 'none'",'strict-transport-security':'max-age=31536000','x-content-type-options':'nosniff','x-frame-options':'DENY'});
 const u='https://example.com/';const html='<title>Test</title><link rel="canonical" href="'+u+'"><meta name="robots" content="index,follow"><h1>Test</h1>';
 assert.deepEqual(inspectPage(html,h,u,true),[]);
 assert.ok(inspectPage(html,h,u,false).includes('indexability'));
 assert.ok(inspectPage(html,h,u+'x',true).includes('canonical'));
 assert.deepEqual(extractLocs('<urlset><url><loc>'+u+'</loc></url></urlset>'),[u]);
 console.log('Monitoring fixtures OK');
}else{
 let failures=0;
 const allowGiftNoindex=process.argv.includes('--allow-gift-noindex');
 const get=async url=>{const res=await fetch(url,{signal:AbortSignal.timeout(15000),redirect:'manual',headers:{'user-agent':'LOTOS-SEO-Monitor/1.1'}});return {res,body:await res.text()}};
 const check=(ok,msg)=>{console.log((ok?'OK ':'FAIL ')+msg);if(!ok)failures++};
 for(const portal of portals){
  try{
   const home=await get(portal.origin+'/');check(home.res.status===200,portal.key+' home '+home.res.status);
   const isNoindex=/\bnoindex\b/i.test(home.res.headers.get('x-robots-tag')||'')||/<meta name="robots" content="[^"]*noindex/i.test(home.body);
   const indexable=!(portal.key==='gift'&&allowGiftNoindex&&isNoindex);
   const sitemap=await get(portal.origin+'/sitemap.xml');check(sitemap.res.status===200,portal.key+' sitemap '+sitemap.res.status);
   const locs=extractLocs(sitemap.body);check(indexable?portal.required.every(p=>locs.includes(portal.origin+p)):locs.length===0,portal.key+' sitemap coverage ('+locs.length+')');
   check(new Set(locs).size===locs.length&&locs.length<=100&&locs.every(x=>x.startsWith(portal.origin+'/')&&!x.endsWith('/404.html')),portal.key+' sitemap scope');
   const robots=await get(portal.origin+'/robots.txt');check(robots.res.status===200&&robots.body.includes('Allow: /')&&(!indexable||robots.body.includes('Sitemap: '+portal.origin+'/sitemap.xml')),portal.key+' robots');
   const urls=new Set([...portal.required.map(p=>portal.origin+p),...locs.filter(x=>x.startsWith(portal.origin+'/')).slice(0,100)]);
   for(const url of urls){const page=url===portal.origin+'/'?home:await get(url);check(page.res.status===200,url+' '+page.res.status);for(const issue of inspectPage(page.body,page.res.headers,url,indexable))check(false,url+' '+issue)}
   check(home.body.includes('name="google-site-verification"'),portal.key+' Google verification tag');
   const missing=await get(portal.origin+'/__lotos-monitor-not-found__/');check(missing.res.status===404,portal.key+' 404');
  }catch(error){check(false,portal.key+' '+error.message)}
 }
 for(const url of ['https://cvecararuma.rs/','https://cvecararuma.rs/proizvodi','https://cvecararuma.rs/dostava-cveca-ruma','https://cvecararuma.rs/cvecara-ruma','https://cvecararuma.rs/robots.txt','https://cvecararuma.rs/sitemap.xml']){
  try{const response=await fetch(url,{signal:AbortSignal.timeout(15000)});check(response.ok,url+' '+response.status);await response.body?.cancel()}catch(error){check(false,url+' '+error.message)}
 }
 console.log('Failures: '+failures);if(failures)process.exitCode=1;
}
