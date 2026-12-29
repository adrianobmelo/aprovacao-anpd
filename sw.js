const prefix='anpd-'+self.registration.scope+'-',cacheName=prefix+'10.6-oficiais-cebraspe-v1';
const files=['protecao-dados.js','protecao.js','regulacao-dados.js','regulacao.js','constitucional-dados.js','constitucional.js','cobertura-dados.js','cobertura.js','cobertura.css','oficiais106.js','etica-dados.js','portugues-dados.js','portugues.js','portugues-rota.js','sobre.js','curso-adm.js','administrativo95.js','aprofundar94.js','aulas93.js','etapa92.js','etapa91.js','etapa90.js','etapa810.js','etapa89.js','etapa88.js','etapa87.js','etapa86.js','etapa85.js','etapa84.js','index.html','eca.html','digital.html','ux.css','simulados.js','mentor.js','corretor.js','auditor-juridico.js','memoria.js','coordenador.js','cebraspe.js','analista.js','manifest.webmanifest','icon.png','icon192.png','icon512.png'].map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const items=await Promise.all(files.map(async url=>{
 const response=await fetch(url,{cache:'no-store',credentials:'same-origin'});
 if(!response.ok||response.redirected)throw Error('Arquivo indisponível: '+url);
  if(url.endsWith('.html')){
   const html=await response.clone().text();
   if(!html.includes('Preparando Versão 10.6')||!html.includes('Versão 10.6 · Instalação no iPad'))throw Error('Versão incompatível: '+url);
  }
 return response;
 }));
 const cache=await caches.open(cacheName);
 await Promise.all(items.map((r,i)=>cache.put(files[i],r)));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('message',e=>{if(e.data==='activate')e.waitUntil(self.skipWaiting())});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);url.search='';url.hash='';
 const key=url.href===self.registration.scope?new URL('index.html',self.registration.scope).href:url.href;
 if(files.includes(key))event.respondWith(caches.open(cacheName).then(c=>c.match(key,{ignoreVary:true})).then(res=>res||fetch(req)));
})
