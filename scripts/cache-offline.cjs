// Inventário dos arquivos do service worker e das dependências locais da PWA.
const vm=require('node:vm')
const assert=require('node:assert/strict')
const scope='https://anpd.invalid/app/'
function list(sw){
 const value=JSON.parse(vm.runInNewContext(sw+'\nJSON.stringify({files,cacheName})',{
  URL,self:{registration:{scope},addEventListener(){}}
 },{timeout:1000,contextCodeGeneration:{strings:false,wasm:false}}))
 const files=value.files.map(u=>{
  const url=new URL(u)
  if(!url.href.startsWith(scope)||url.search||url.hash)throw Error('Recurso offline fora do escopo: '+u)
  const name=url.href.slice(scope.length)
  if(!/^[a-zA-Z0-9_-][a-zA-Z0-9_./-]*$/.test(name)||name.split('/').some(s=>!s||s==='.'||s==='..'))throw Error('Caminho offline inválido: '+name)
  return name
 })
 assert.ok(files.length&&new Set(files).size===files.length,'Inventário offline vazio ou duplicado')
 assert.ok(typeof value.cacheName==='string'&&value.cacheName.startsWith('anpd-'+scope+'-')&&value.cacheName.length>('anpd-'+scope+'-').length,'Identificador de cache inválido')
 return {files,cache:value.cacheName}
}
function localPath(value){
 const u=new URL(value,scope)
 if(u.origin!==new URL(scope).origin)return null
 if(!u.href.startsWith(scope))throw Error('Dependência local fora do escopo: '+value)
 return u.pathname.slice(new URL(scope).pathname.length)||'index.html'
}
function release(html){
 const versions=[...html.matchAll(/Versão (\d+)\.(\d+)(?:\.(\d+))?(?![\d.])/g)].map(m=>m[0])
 if(versions.length<2||versions.some(v=>v!==versions[0]))throw Error('Versão ausente ou divergente')
 return versions[0].slice(7)
}
function inspect(sw,hash,read,strict=false){
 const {files,cache}=list(sw)
 const set=new Set(files)
 for(const name of ['index.html','manifest.webmanifest',...(strict?['eca.html','digital.html']:[])])assert.ok(set.has(name),'Arquivo obrigatório ausente do cache: '+name)
 const required=(value,source)=>{
  const path=localPath(value)
  if(path&&!set.has(path))throw Error('Dependência offline ausente: '+path+' em '+source)
 }
 const version=release(read('index.html'))
 for(const page of files.filter(f=>f.endsWith('.html'))){
  const html=read(page)
  if(strict&&release(html)!==version)throw Error('Versão divergente em '+page)
  for(const m of html.matchAll(/<(script|link)\b[^>]*>/gi)){
   const attr=m[1].toLowerCase()==='script'?'src':'href'
   const ref=m[0].match(new RegExp('\\b'+attr+'\\s*=\\s*(?:"([^"]+)"|\'([^\']+)\'|([^\\s>]+))','i'))
   if(ref)required(ref[1]||ref[2]||ref[3],page)
  }
 }
 const manifest=JSON.parse(read('manifest.webmanifest'))
 for(const icon of manifest.icons||[])required(icon.src,'manifest.webmanifest')
 if(manifest.start_url)required(manifest.start_url,'manifest.webmanifest')
 if(strict&&!cache.includes('-'+version+'-')&&!cache.endsWith('-'+version))throw Error('Nome do cache não corresponde à versão '+version)
 const assets=JSON.stringify([...files].sort().map(file=>[file,hash(file)]))
 return {files,cache,assets,version,worker:hash('sw.js')}
}
function checkUpdate(base,next){
 for(const file of base.files)if(!next.files.includes(file))throw Error('Recurso offline removido: '+file)
 if((base.assets!==next.assets||base.worker!==next.worker)&&base.cache===next.cache)
  throw Error('Cache offline reutilizado após alteração em recurso ou service worker')
}
module.exports={list,inspect,release,checkUpdate}
