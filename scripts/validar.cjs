// Node 20+ · sem dependências. Execute a partir da raiz.
const {execFileSync}=require('node:child_process')
const vm=require('node:vm')
const offline=require('./cache-offline.cjs')
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024})
const floor='d2d9ffc089bdbc87dd37ce7a8936ac81f09b81df'
const base=process.argv[2]||process.env.BASE_SHA||'origin/main'
const tip=process.argv[3]||'HEAD'
for(const ref of [base,tip])if(!/^[a-zA-Z0-9][a-zA-Z0-9._/-]*$/.test(ref))throw Error('Referência inválida')
const remote=git('remote','get-url','origin').trim()
const repo=remote.match(/^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([^/]+\/[^/]+?)(?:\.git)?\/?$/i)?.[1]||''
if(repo.toLowerCase()!=='adrianobmelo/aprovacao-anpd'||process.env.GITHUB_REPOSITORY&&process.env.GITHUB_REPOSITORY.toLowerCase()!==repo.toLowerCase())throw Error('Origem incorreta')
git('merge-base','--is-ancestor',floor,base)
git('merge-base','--is-ancestor',base,tip)
if(!process.env.CI&&git('status','--porcelain').trim())throw Error('Faça commit das alterações antes da validação')
function validate(repo,base,next) {
 const fail=msg=>{throw Error(msg)}
 if(repo.toLowerCase()!=='adrianobmelo/aprovacao-anpd')fail('Repositório incorreto')
 const version=x=>{
  const tags=[...x.html.matchAll(/Versão (\d+)\.(\d+)(?:\.(\d+))?(?![\d.])/g)]
  if(tags.length<2||tags.some(t=>t[0]!==tags[0][0]))fail('Versão ausente ou divergente')
  return tags[0].slice(1).map(n=>Number(n||0))
 }
 const [a,b,patch]=version(base),[c,d,revision]=version(next)
 if(c<5||c<a||c===a&&(d<b||d===b&&revision<patch))fail('Regressão de versão')
 if(base.html!==next.html&&a===c&&b===d&&patch===revision)fail('Atualize a versão da interface')
 offline.checkUpdate(base.offline,next.offline)
 const old=base.data,n=next.data
 if(n.key!=='anpd-1'||!n.saved)fail('Armazenamento incompatível')
 for(const [k,min] of Object.entries({topics:16,exams:61,bank:111,corpus:81,course:13,origins:27,names:8})){
  if(n[k].length<Math.max(min,old[k].length))fail('Acervo reduzido em '+k)
  if(old[k].some((id,i)=>id!==n[k][i]))fail('Identificador alterado em '+k+' sem migração')
 }
 return [c,d,revision].join('.')
}
function inspect(ref,strict=false){
 const read=file=>git('show',ref+':'+file).replace(/\r\n/g,'\n')
 const html=read('index.html'),sw=read('sw.js')
 const precache=offline.inspect(sw,p=>git('rev-parse','--verify',ref+':'+p).trim(),read,strict)
 JSON.parse(read('manifest.webmanifest'))
 new vm.Script(sw)
 const app=html.split('<script>')[1].split('</script>')[0]
 new vm.Script(app)
 if(!app.includes('\npage(0)'))throw Error('Inicialização não encontrada')
 const setup=`const localStorage={getItem:()=>'${JSON.stringify({"done":{},"counts":{},"errors":[],"history":[1],"notes":"teste","draft":"","review":[],"hours":0,"library":{"5":{"note":"lei","marks":[]}},"mapNotes":{"0-0":"mapa"}})}'},document={querySelector:()=>({}),addEventListener(){}},window={addEventListener(){}};`
 const data=JSON.parse(vm.runInNewContext(setup+app.split('\npage(0)')[0]+'\n;'+`JSON.stringify({
 key,saved:d.notes==='teste'&&d.history[0]===1&&d.library['5'].note==='lei'&&d.mapNotes['0-0']==='mapa',
 names,topics:topics.map(t=>t[0]),course:course.map(t=>t[0]),corpus:corpus.map(t=>t[0]),
 bank:bank.map(t=>t[1]),exams:exams.map(t=>JSON.stringify([t[0],t[1],t[7]])),origins,
 features:[library,maps,saveBranch,highlight,speakLaw,performanceLaw,reinforce,pastExams,backup,restore].map(f=>f.name)
})`,{}, {timeout:3000,contextCodeGeneration:{strings:false,wasm:false}}))
 return {html,sw,offline:precache,data}
}
const original=inspect(floor),previous=inspect(base),candidate=inspect(tip,true)
validate(repo,original,candidate)
console.log('Aprovação ANPD',validate(repo,previous,candidate),'· estrutura e compatibilidade conferidas')
require('./revisao-ux.cjs').check(base,tip)
require('./teste-revisao-ux.cjs')
require('./teste-cache-offline.cjs')
require('./teste-salvamento.cjs')
require('./teste-backup.cjs')
require('./teste-agentes105.cjs')
require('./teste-oficiais106.cjs')
