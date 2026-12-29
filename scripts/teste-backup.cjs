const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'..')
const store=new Map()
let fail=null,download=null
const localStorage={getItem:k=>store.get(k)??null,setItem(k,v){if(fail?.(k,v))throw Error('Quota');store.set(k,v)},removeItem(k){if(fail?.(k,null))throw Error('Quota');store.delete(k)}}
const valid={valid:()=>true}
const ctx=vm.createContext({localStorage,etapasANPD:[],administrativo95:{catalog:new Map([['ab1',{}],['ab2.1',{}]])},prova88:valid,
 simuladoANPD:valid,coordenadorANPD:valid,armadilhasCE:valid,memoriaANPD:{...valid,init:()=>{}},auditorANPD:valid,corretorANPD:valid,valid6:()=>true,
 Blob:class {constructor(parts){download=JSON.parse(parts.join(''))}},URL:{createObjectURL:()=>'',revokeObjectURL:()=>{}},
 document:{createElement:()=>({click:()=>{}})},setTimeout:()=>{}})
const api=vm.runInContext(fs.readFileSync(path.join(root,'etapa810.js'),'utf8')+'\n;copia810',ctx)
const [lgpd,eca,digital]=api.keys
const subject=(s='lgpd',history=[1])=>({subject:s,done:{},history,errors:[],review:[],hours:0})
const pack=(h=[1])=>({format:'anpd-backup-1',time:Date.now(),data:{[lgpd]:subject('lgpd',h),[eca]:subject('eca'),[digital]:subject('digital'),[api.keys[3]]:null,[api.keys[4]]:null}})
const encode=JSON.stringify
const reset=p=>{store.clear();for(const k of api.keys)if(p.data[k]!==null)store.set(k,encode(p.data[k]));fail=null}
const throws=f=>assert.throws(f)
const previous=pack()
delete previous.data[lgpd].subject
assert.equal(api.parse(encode(previous)).data[lgpd].history.length,1)
const admin={s:1,difficulty:2,last:100,due:200,grade:2,strongError:false,hits:1,total:1}
// O conteúdo é carregado de verdade para conferir os IDs do simulado restaurado.
const lessons=vm.runInContext(fs.readFileSync(path.join(root,'portugues-dados.js'),'utf8')+'\n;aulasPT',ctx)
const ethics=vm.runInContext(fs.readFileSync(path.join(root,'etica-dados.js'),'utf8')+'\n;aulasET',ctx)
vm.runInContext(fs.readFileSync(path.join(root,'portugues.js'),'utf8'),ctx)
const ids=['pt1','pt2','pt3',...[2,8,4,4].flatMap((n,i)=>Array.from({length:n},(_,j)=>'pt'+(4+i)+'.'+(1+j)))]
assert.deepEqual(Array.from(lessons,t=>t.id),ids)
const texts=new Set()
for(const t of lessons){
 assert.ok(t.titulo&&t.teoria&&t.exemplo&&t.dica&&t.mapa.length>=3)
 assert.equal(t.questoes.length,3)
 for(const [text,key,note] of t.questoes){
  assert.ok(text&&['C','E'].includes(key)&&note&&!texts.has(text))
  texts.add(text)
 }
}
const etIds=['et1','et1.1','et2','et2.1','et3','et3.1','et3.2']
assert.deepEqual(Array.from(ethics,t=>t.id),etIds)
for(const t of ethics){
 assert.ok(t.teoria&&t.dica&&t.exemplo&&t.mapa.length>=3&&new URL(t.fonte).protocol==='https:')
 assert.equal(t.questoes.length,t.id.includes('.')?8:6)
 for(const [text,key,why] of t.questoes){
  assert.ok(text&&why&&!texts.has(text)&&['C','E'].includes(key))
  texts.add(text)
 }
}
const etPack=pack()
// Simulado salvo com as quatro aulas antigas de Ética continua restaurável após a ampliação.
etPack.data[lgpd].et97={cards:{'et1.1':admin},items:{},runs:0,run:{ids:['et1.1/0','et2.1/0','et3.1/0','et3.2/0'],answers:['C']}}
assert.equal(api.parse(encode(etPack)).data[lgpd].et97.run.answers[0],'C')
etPack.data[lgpd].et97.run.ids[0]='pt1/0'
throws(()=>api.parse(encode(etPack)))
console.log('Ética · 7 aulas, 50 itens, simulado legado e isolamento de Português')
const ptPack=pack()
ptPack.data[lgpd].pt96={cards:{pt1:admin},items:{},runs:0,run:{ids:ids.map(id=>id+'/0'),answers:['E']}}
assert.equal(api.parse(encode(ptPack)).data[lgpd].pt96.run.answers[0],'E')
ptPack.data[lgpd].pt96.run.ids[1]='pt1/0'
throws(()=>api.parse(encode(ptPack)))
console.log('Português · 21 aulas, 63 itens únicos, retomada e rejeição de IDs duplicados')
const withAdmin=pack()
Object.assign(withAdmin.data[lgpd],{admin95:{ab1:admin},runAdm952:{ids:['ab1','ab2.1'],j:0,hits:1,answer:'C'},notesAdm952:{ab1:'anotação'},textAdm952:'texto'})
api.parse(encode(withAdmin))
for(const make of [
 s=>{s.runAdm952.ids=['ab1','ab1']},s=>{s.runAdm952.ids=['nao-existe']},s=>{s.runAdm952.j=2},s=>{s.runAdm952.hits=3},
 s=>{s.admin95.ab1.due=100},s=>{s.admin95.ab1.hits=2},s=>{s.admin95.ab1.strongError='false'},s=>{s.notesAdm952.ab1=42}
]){const p=JSON.parse(encode(withAdmin));make(p.data[lgpd]);throws(()=>api.parse(encode(p)))}
throws(()=>api.parseSubject('{"__proto__":{}}',lgpd))
reset(pack());let before=JSON.stringify([...store]);const invalid=pack();invalid.data[lgpd].history=[2]
throws(()=>api.apply(invalid));assert.equal(JSON.stringify([...store]),before)
const changed=pack([1,0]);changed.data[eca].history=[0,0]
api.apply(changed,[lgpd]);assert.equal(JSON.parse(store.get(lgpd)).history.length,2);assert.equal(JSON.parse(store.get(eca)).history.length,1)
assert.equal(JSON.parse(store.get(api.undo)).data[lgpd].history.length,1)
reset(pack());store.set(api.undo,'previous');before=JSON.stringify([...store]);fail=(k,v)=>{if(k===eca){fail=null;return true}return false}
throws(()=>api.apply(changed,[lgpd,eca]));assert.equal(JSON.stringify([...store]),before)
fail=k=>k===api.undo;throws(()=>api.apply(changed,[lgpd,eca]));assert.equal(JSON.stringify([...store]),before)
reset(pack());store.set(lgpd,'{ inv\xE1lido');api.apply(changed,[lgpd]);assert.equal(JSON.parse(store.get(lgpd)).history.length,2)
const recovery=JSON.parse(store.get(api.undo));assert.equal(recovery.format,'anpd-recovery-1');assert.equal(recovery.data[lgpd],'{ inv\xE1lido')
api.exportPrevious();assert.equal(download.data[lgpd],recovery.data[lgpd]);throws(()=>api.parse(encode(recovery)))
ctx.key=lgpd;ctx.d=subject('lgpd',[0,-1,1]);ctx.lessons=[]
ctx.save=()=>false
const restored=subject('lgpd',[1,1]);assert.equal(api.restoreCurrent(restored),false);assert.equal(ctx.d.history.length,3)
ctx.save=v=>{store.set(lgpd,encode(v));return true}
assert.equal(api.restoreCurrent(restored),true);assert.equal(ctx.d.history.length,2)
ctx.d.history.push(-1);assert.equal(api.exportAll(),'anpd-backup-1');assert.equal(download.data[lgpd].history.length,3);assert.equal(JSON.parse(store.get(lgpd)).history.length,2)
store.set(eca,'{malformed');assert.equal(api.exportAll(),'anpd-recovery-1');assert.equal(download.data[eca],'{malformed')
for(const f of ['index.html','eca.html','digital.html']){
 const html=fs.readFileSync(path.join(root,f),'utf8'),start=html.indexOf('function offer(worker)'),end=html.indexOf('async function setup',start)
 let ok=false,messages=[]
 const refresh={},c=vm.createContext({notice:{},document:{querySelector:()=>refresh},save:()=>ok,reloading:false})
 vm.runInContext(html.slice(start,end),c);c.offer({postMessage:m=>messages.push(m)});refresh.onclick();assert.equal(c.reloading,false);assert.equal(messages.length,0)
 ok=true;refresh.onclick();assert.equal(c.reloading,true);assert.deepEqual(messages,['activate'])
}
console.log('Backup: validação de formatos, estado administrativo, cópia parcial, rollback, recuperação, exportação e atualização com falha de salvamento aprovados.')
