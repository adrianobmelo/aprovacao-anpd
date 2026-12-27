const assert=require('node:assert/strict')
const {inspect,checkUpdate}=require('./cache-offline.cjs')
const page=v=>'<span>Preparando Versão '+v+'</span><footer>Versão '+v+'</footer><link href="ux.css"><script src="./mentor.js"></script>'
const worker=(name,files)=>"const prefix='anpd-'+self.registration.scope+'-',cacheName=prefix+'"+name+"'; const files="+JSON.stringify(files)+".map(f=>new URL(f,self.registration.scope).href)"
const paths=['index.html','eca.html','digital.html','manifest.webmanifest','icon.png','mentor.js','ux.css']
const texts={'index.html':page('9.5.4'),'eca.html':page('9.5.4'),'digital.html':page('9.5.4'),'manifest.webmanifest':'{"start_url":"./","icons":[{"src":"icon.png"}]}'}
const make=(name='9.5.4-v1',files=paths,changes={},override={})=>inspect(worker(name,files),
 f=>{if(!paths.includes(f)&&f!=='sw.js')throw Error('Arquivo inexistente '+f);return changes[f]||f},
 f=>override[f]||texts[f],true)
const a=make()
assert.doesNotThrow(()=>checkUpdate(a,make()))
for(const f of ['mentor.js','ux.css','eca.html','icon.png','sw.js'])assert.throws(()=>checkUpdate(a,make('9.5.4-v1',paths,{[f]:'novo'})),/Cache offline reutilizado/)
assert.doesNotThrow(()=>checkUpdate(a,make('9.5.4-v2',paths,{'mentor.js':'novo'})))
assert.throws(()=>make('9.5.4-v1',paths.filter(f=>f!=='eca.html')),/Arquivo obrigatório/)
assert.throws(()=>make('9.5.4-v1',paths.filter(f=>f!=='mentor.js')),/Dependência offline ausente/)
assert.throws(()=>make('9.5.4-v1',[...paths,'mentor.js']),/duplicado/)
assert.throws(()=>make('9.5.4-v1',[...paths,'absent.js']),/Arquivo inexistente/)
assert.throws(()=>make('9.5.4-v1',paths,{}, {'eca.html':page('9.5.3')}),/Versão divergente/)
assert.throws(()=>make('9.5.3-v1'),/Nome do cache/)
console.log('OK · inventário, dependências, versão das páginas e renovação do cache')

 // Exercita o próprio service worker com CacheStorage e respostas fictícias.
async function install(fault){
 const fs=require('node:fs'),vm=require('node:vm')
 const source=fs.readFileSync('sw.js','utf8'),events={},current=require('./cache-offline.cjs').list(source),version=require('./cache-offline.cjs').release(fs.readFileSync('index.html','utf8')),previous='anpd-https://anpd.invalid/app/-anterior',stored=new Map([[previous,new Map([['old','preservado']])]])
 const self={registration:{scope:'https://anpd.invalid/app/'},addEventListener:(name,fn)=>events[name]=fn}
 const caches={open:async name=>{
  if(!stored.has(name))stored.set(name,new Map())
  return {put:async (url,response)=>stored.get(name).set(url,response)}
 }}
 const fetch=async url=>{
  const html=url.endsWith('.html'),bad=fault&&url.endsWith('eca.html')
  const body=bad?'Preparando Versão 0.0 · Instalação no iPad':'Preparando Versão '+version+' · Instalação no iPad'
  return {ok:true,redirected:false,clone:()=>({text:async()=>html?body:''})}
 }
 vm.runInNewContext(source,{self,caches,fetch,URL},{timeout:1000})
 let task
 events.install({waitUntil:p=>task=p})
 if(fault){await assert.rejects(task,/Versão incompatível/);assert.equal(stored.size,1)}
 else{await task;assert.equal(stored.get(current.cache).size,current.files.length)}
 assert.equal(stored.get(previous).get('old'),'preservado')
}
Promise.resolve().then(()=>install(true)).then(()=>install(false)).then(()=>console.log('OK · instalação inconsistente rejeitada, cache anterior preservado')).catch(e=>{console.error(e);process.exitCode=1})
