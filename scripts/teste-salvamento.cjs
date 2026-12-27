const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const data = {
  history: [], errors: [0,1], attempts6: [], byArt: {}, memory78: {},
  run: {ids:[0,1],j:0,total:0}, notes: 'preservar'
}
const snapshot = x => JSON.parse(JSON.stringify(x))
let stored = snapshot(data), fail = false, confidence = true, writes = 0, quizzes = 0
const elements = new Map()
const sandbox = {
  d:data,key:'anpd-1',bank:[['C'],['E']],
  $:id => {if (!elements.has(id)) elements.set(id,{});return elements.get(id)},
  save:() => {writes++;if(fail)return false;stored=snapshot(data);return true},
  track6:(id,v) => {if(!confidence)return false;data.attempts6.push([id,v,2]);return true},
  tally:(id,v) => {data.byArt[id]=(data.byArt[id]||0)+1},
  memoriaANPD:{
    track:(id,v) => {data.memory78[id]=(data.memory78[id]||0)+1},
    schedule:(prev,grade,now) => ({s:1,difficulty:5,last:now,due:now+86400000,grade})
  },
  quiz:() => {quizzes++},page:()=>{},alert:()=>{}
}
const ctx = vm.createContext(sandbox)
for (const name of ['coordenador.js','administrativo95.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..',name),'utf8'),ctx,{filename:name})
}
const co = vm.runInContext('coordenadorANPD',ctx)
const admin = vm.runInContext('administrativo95',ctx)
function unchanged(prior){assert.deepEqual(snapshot(data),prior);assert.deepEqual(stored,prior)}
const run = data.run
const initial = snapshot(data)
assert.equal(co.record(1,0,'main',run),undefined,'stale question cannot overwrite current session')
unchanged(initial)
fail = true
co.answer(0)
unchanged(initial)
assert.equal(data.run,run,'rollback retains session reference')
assert.equal(quizzes,0)
fail = false
confidence = false
const rejectedWrites = writes
co.answer(0)
unchanged(initial)
assert.equal(writes,rejectedWrites)
confidence = true
const retryWrites = writes
co.answer(0)
assert.equal(quizzes,1)
assert.equal(writes,retryWrites+1)
assert.equal(run.a,'C')
assert.equal(run.total,1)
assert.deepEqual(snapshot(data.history),[1])
assert.deepEqual(snapshot(data.errors),[1])
assert.equal(data.attempts6.length,1)
assert.equal(data.byArt[0],1)
assert.equal(data.memory78[0],1)
assert.deepEqual(stored,snapshot(data))
const committed = snapshot(data)
co.answer(0)
unchanged(committed)
assert.equal(quizzes,1)
assert.equal(writes,retryWrites+1)

fail = true
assert.equal(co.record(1,0,'lesson'),undefined)
unchanged(committed)
fail = false
assert.equal(co.record(1,0,'lesson'),-1,'same box may retry')
assert.equal(co.record(1,0,'lesson'),undefined,'same box cannot count twice')
assert.deepEqual(snapshot(data.history),[1,-1])
assert.equal(data.attempts6.length,2)
assert.equal(data.memory78[1],1)
assert.deepEqual(stored,snapshot(data))

const id = admin.catalog.keys().next().value
const choice = admin.catalog.get(id).key
assert.equal(admin.validRun({ids:[id,id],j:0,hits:0}),false)
assert.equal(admin.validRun({ids:[id],j:1,hits:0}),false)
assert.equal(admin.validRun({ids:[id],j:0,hits:1}),false)
assert.equal(admin.validRun({ids:[id],j:0,hits:0}),true)
assert.equal(co.persist(()=>{data.runAdm952={ids:[id],j:0,hits:0}}),true)
const arun = data.runAdm952, beforeAdmin = snapshot(data)
fail = true
assert.equal(admin.respond(id,choice,0,arun),null)
unchanged(beforeAdmin)
assert.equal(data.runAdm952,arun)
fail = false
const adminWrites = writes
assert.equal(admin.respond(id,choice,0,arun).registered,true)
assert.equal(writes,adminWrites+1)
assert.equal(data.admin95[id].hits,1)
assert.equal(data.admin95[id].total,1)
assert.equal(arun.hits,1)
assert.ok(arun.answer)
assert.equal(admin.validRun(arun),true)
const adminCommitted = snapshot(data)
assert.equal(admin.respond(id,choice,0,arun),null)
unchanged(adminCommitted)
assert.equal(writes,adminWrites+1)

assert.equal(co.persist(()=>{data.runAdm952={ids:[id],j:0,hits:0}}),true)
const freeRun = data.runAdm952, beforeFree = snapshot(data)
const previousCard = snapshot(data.admin95[id])
fail = true
assert.equal(admin.respond(id,choice,0,freeRun),null)
unchanged(beforeFree)
assert.equal(data.runAdm952,freeRun)
fail = false
assert.equal(admin.respond(id,choice,0,freeRun).registered,false)
assert.equal(freeRun.hits,1)
assert.deepEqual(snapshot(data.admin95[id]),previousCard,'free practice does not count twice in schedule')
const beforeDelete = snapshot(data)
fail = true
assert.equal(co.persist(()=>{delete data.runAdm952}),false)
unchanged(beforeDelete)
assert.equal(data.runAdm952,freeRun)
assert.equal(co.persist(()=>{data.notes='replace';return false}),false)
unchanged(beforeDelete)
fail = false
assert.equal(co.persist(()=>{delete data.run;delete data.activity801}),true)
const beforeErrors = snapshot(data)
fail = true
co.errors()
unchanged(beforeErrors)
assert.equal(quizzes,1)
fail = false
co.errors()
assert.equal(quizzes,2,'retry starts training after save succeeds')
assert.deepEqual(snapshot(data.run.ids),[1])
assert.deepEqual(stored,snapshot(data))
console.log('Salvamento: rollback, retry, contagem única e treino administrativo aprovados.')

const exam = {ids:[0,1],sheet81:[[null,0,false,4],[null,0,false,4]],j:0,start81:Date.now(),end81:Date.now()+60000}
assert.equal(co.persist(()=>{data.run=exam}),true)
let renders=0
Object.assign(sandbox,{
  setInterval:()=>{},recordOf:()=>({row:['','tema','','','','contexto']}),
  safe:String,btn:()=>'',tag:()=>'',act:()=>'',show:()=>{renders++}
})
sandbox.memoriaANPD.cardId=id=>id
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','simulados.js'),'utf8'),ctx)
const sim=vm.runInContext('simuladoANPD',ctx)
const beforeSim=snapshot(data)
fail=true
sim.edit(0,1);sim.edit(1,3);sim.edit(2,true);sim.edit(3,1)
unchanged(beforeSim)
assert.equal(renders,0)
assert.equal(data.run,exam)
fail=false
sim.edit(0,1);sim.edit(1,3);sim.edit(2,true);sim.edit(3,1)
assert.deepEqual(snapshot(exam.sheet81[0]),[1,3,true,4])
assert.equal(exam.j,1)
assert.equal(renders,4)
assert.deepEqual(stored,snapshot(data))

// Exercise the integrated examination through its actual mount handlers.
let clock=100000, timer, savedExam=null, examFail=false, attempted=0
class Node {
  constructor(tag){this.tag=tag;this.children=[];this.textContent='';this.nodes={}}
  append(n){this.children.push(n)}
  setAttribute(){}
  showModal(){}
  remove(){}
  close(){this.onclose?.()}
  set innerHTML(html){
    this.children=[];this.nodes={};this.html=html
    if(this.tag==='dialog'){
      this.nodes['[data-close]']=new Node('button')
      this.nodes['[role="alert"]']=new Node('p')
      if(html.includes('<time>'))this.nodes.time=new Node('time')
    }else if(this.tag==='details')this.nodes.button=new Node('button')
  }
  querySelector(s){return this.nodes[s]||null}
}
const doc={createElement:tag=>new Node(tag),body:new Node('body')}
class Clock extends Date {static now(){return clock}}
const full={
  etapasANPD:[],document:doc,Date:Clock,safe:String,alert:()=>{},confirm:()=>true,
  setInterval:f=>{timer=f;return 1},clearInterval:()=>{},
  localStorage:{
    getItem:()=>savedExam,
    setItem:(key,value)=>{attempted++;assert.equal(key,'anpd-prova-88');if(examFail)throw Error('quota');savedExam=value}
  }
}
const fullctx=vm.createContext(full)
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','etapa88.js'),'utf8'),fullctx)
const box=new Node('div')
full.etapasANPD[0]({box,previous:new Node('div')})
box.children[0].querySelector('button').onclick()
const dlg=doc.body.children[0]
const press=label=>{const b=dlg.children.find(n=>n.tag==='button'&&n.textContent===label);assert.ok(b,label);b.onclick()}
const examInitial=savedExam
examFail=true
press('Certo');press('Próximo');press('Encerrar prova')
assert.equal(savedExam,examInitial)
assert.ok(dlg.children.some(n=>n.textContent.includes('Item 1')))
assert.ok(dlg.querySelector('[role="alert"]').textContent.includes('salvar'))
examFail=false
press('Certo');press('Próximo')
assert.equal(JSON.parse(savedExam).a[0],'C')
assert.equal(JSON.parse(savedExam).i,1)
const preExpiry=savedExam
clock=JSON.parse(savedExam).end+1000
examFail=true
const beforeTick=attempted
timer();timer();timer()
assert.equal(attempted,beforeTick+1,'expiry does not retry every second')
assert.equal(savedExam,preExpiry)
assert.equal(dlg.querySelector('time').textContent,'00:00:00')
examFail=false
press('Encerrar prova')
assert.equal(JSON.parse(savedExam).finished,true)
assert.ok(dlg.html.includes('Resultado'))
const completed=savedExam
examFail=true
press('Recomeçar')
assert.equal(savedExam,completed)
assert.ok(dlg.html.includes('Resultado'))
examFail=false
press('Recomeçar')
assert.equal(JSON.parse(savedExam).finished,false)
assert.equal(JSON.parse(savedExam).a[0],'')
console.log('Simulados adaptativo e integral: falha, retry, expiração e reinício aprovados.')
