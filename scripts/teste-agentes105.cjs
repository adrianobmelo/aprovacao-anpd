// 10.5 · Ritual semanal, meta/mínimos, discursiva externa, teto de revisão
// e data de conferência do auditor. Dados fictícios, sem navegador.
const assert=require('node:assert')
const fs=require('node:fs')
const vm=require('node:vm')
const load=(file,ctx)=>vm.runInContext(fs.readFileSync(file,'utf8'),ctx)

// Analista: mínimos, meta de 60% e relatório por disciplina.
const ctx={console,setInterval:()=>0,clearInterval(){}}
vm.createContext(ctx)
load('analista.js',ctx)
const analista=vm.runInContext('analistaANPD',ctx)
const exam=analista.exam([...Array(30).fill(1),...Array(20).fill(0)],[...Array(21).fill(1),...Array(49).fill(-1)])
assert.equal(exam.basic.toMinimum,0)
assert.equal(exam.basic.toTarget,0)
assert.equal(exam.specific.net,-28)
assert.equal(exam.specific.toMinimum,49)
assert.equal(exam.total.toTarget,70)
assert.equal(exam.passed,false)
const sim=analista.sims([{name:'LGPD',pairs:[[1,3],[-1,3],[0,0],[1,1]]}])[0]
assert.deepEqual([sim.net,sim.blank,sim.highErrors,sim.lowHits,sim.target,sim.toTarget],[1,1,1,1,3,2])
const stats=analista.analyze({history:Array(20).fill(1)})
assert.deepEqual([stats.target,stats.toTarget,stats.floor,stats.toFloor],[12,0,6,0])
assert.match(analista.panel([{s:0,name:'LGPD',stats}],true,{sims:[{name:'LGPD',pairs:[[1,3]]}],exam}),/Ritual semanal[\s\S]*Mínimos objetivos|abaixo de algum mínimo/i)

// Corretor: nota externa, espelho importado e prioridade de reescrita.
load('corretor.js',ctx)
const corretor=vm.runInContext('corretorANPD',ctx)
const item={checks:[true,false],nc:15,ne:2,ext:11.5,off:false,note:'',ref:'',source:'manual',minutes:25,end:0,left:null,
 history:[{checks:[true,false],nc:15,ne:2,ext:11.5,off:false,note:'',ref:'',source:'manual',text:'linha',at:1}]}
assert.equal(corretor.valid({oficina75:{caso:item}}),true)
assert.equal(corretor.valid({oficina75:{caso:{...item,ext:21}}}),false)
assert.equal(corretor.valid({oficina75:{caso:{...item,ext:undefined}}}),true) // dado antigo
const fb=corretor.feedback(JSON.stringify({referencia:'r1',conteudo:14,erros:3,fuga:false,espelho:[true,false,true],parecer:'ok'}),'r1')
assert.deepEqual(fb.checks,[true,false,true])
assert.throws(()=>corretor.feedback(JSON.stringify({referencia:'r1',conteudo:14,erros:3,fuga:false,espelho:[1],parecer:'ok'}),'r1'))
const prio=corretor.priority({oficina75:{caso:item}},'anpd-1')
assert.equal(prio.n,11.5)
assert.match(prio.reason,/Nota externa 11,50\/20\. Reescreva atacando:/)

// Auditor: data de conferência por dispositivo e alerta de defasagem.
Object.assign(ctx,{safe:x=>String(x),btn:(a,b)=>'<button>'+a+'</button>',recordOf:id=>({id,row:[id,'Tema'],head:''}),
 shelf:[{id:'1',row:['1','Tema'],head:''}],memoriaANPD:{current:()=>0},$ :()=>null})
load('auditor-juridico.js',ctx)
const auditor=vm.runInContext('auditorANPD',ctx)
assert.equal(auditor.checkedAt,'25/12/2026')
assert.equal(auditor.assess({id:'999',row:['999','Tema'],head:'',body:'x'}).checkedAt,null)
assert.equal(auditor.stale105(Date.parse('2027-03-01T12:00:00')),true)
assert.equal(auditor.stale105(Date.parse('2026-12-29T12:00:00')),false)
assert.match(auditor.notice('999',false),/Sem conferência registrada/)

// Simulados: result105 válido e relatório antigo sem o campo continua válido.
const bank=Array.from({length:60},()=>['C','item','porque'])
Object.assign(ctx,{bank,key:'anpd-1',d:{history:[],errors:[],reports81:[]},
 memoriaANPD:{cardId:i=>String(i),current:()=>0,queue:()=>[],sort:()=>0,entries:()=>[],track(){}},
 recordOf:i=>({row:[i,'Tema','','','','ctx']}),especialistaCE:{pool:()=>bank.map((_,i)=>i)},
 coordenadorANPD:{select:(p)=>p,pending:()=>[],seen:()=>new Set(),persist:fn=>fn()!==false,commit(){}},
 btn:(a)=>'<button>'+a+'</button>',show(){},tag:x=>x,page(){},save:()=>true,quiz(){},
 auditorANPD:{notice:()=>''}})
load('simulados.js',ctx)
const simulado=vm.runInContext('simuladoANPD',ctx)
const report={ids:[0,1,2,3,4,5,6,7,8,9],start81:1000,end81:1000+10*90000,closed81:2000,
 sheet81:Array.from({length:10},()=>[0,3,false,0])}
assert.equal(simulado.valid({reports81:[report]}),true)
assert.equal(simulado.valid({reports81:[{...report,result105:{pairs:Array.from({length:10},()=>[1,3])}}]}),true)
assert.equal(simulado.valid({reports81:[{...report,result105:{pairs:[[2,3]]}}]}),false)

// Mentor: teto de revisão e ritual semanal no plano de 60 min.
const store={}
const agenda=s=>({s,cards:[],due:Array.from({length:30},(_,i)=>({id:'c'+i,due:0,strong:false,grade:2})),running:false,next:'x',studied:0})
Object.assign(ctx,{
 course:Array(13),localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v}},
 document:{querySelector:()=>null,addEventListener(){},hidden:false},
 window:{addEventListener(){},history:{replaceState(){}}},location:{hash:'',pathname:'/',search:''},
 MutationObserver:class{observe(){}},etapasANPD:[],safe:x=>String(x),
 cursoAdm:{init(){},agenda:()=>agenda(3),exit(){},guide(){}},
 cursoPT:{agenda:()=>agenda(4),lastResult:()=>null},cursoET:{agenda:()=>agenda(5),lastResult:()=>null},
 cursoCF:{agenda:()=>agenda(6),lastResult:()=>null},cursoRG:{agenda:()=>agenda(7),lastResult:()=>null},
 cursoPB:{agenda:()=>agenda(8),lastResult:()=>null},
 memoriaANPD:{...ctx.memoriaANPD,queue:()=>[],sort:(a,b)=>a.due-b.due},
 coordenadorANPD:{...ctx.coordenadorANPD,pending:()=>[],seen:()=>new Set()},
 corretorANPD:{priority:()=>null},simuladoANPD:simulado,especialistaCE:{recommend(){}},
 page(){},library(){},lesson(){},write6(){},sairPT(){},abrirPT(){},abrirET(){},abrirCF(){},abrirRG(){},abrirPB(){},
 d:{done:{},history:[],errors:[],reports81:[]},key:'anpd-1'})
ctx.document.querySelector=()=>({querySelector:()=>null,querySelectorAll:()=>[],append(){},insertAdjacentHTML(){}})
load('mentor.js',ctx)
const mentor=ctx.mentorANPD
assert.equal(mentor.reviewCap105(60),20)
assert.equal(mentor.reviewCap105(15),10)
const row=s=>({s,name:'D'+s,cards:[],due:agenda(s).due,errors:0,repeats:0,remaining:[1],resume:false,next:3,rank:1,net:0,n:0,order:s,studied:0,sim:false,ready:false,running:false,writing:null,
 stats:analista.analyze({history:[]})})
const plan=mentor.plan([row(0),row(1),row(2)],agenda(3),agenda(4),agenda(5),agenda(6),agenda(7),agenda(8))
const reviewMinutes=plan.filter(t=>t.kind==='review').reduce((n,t)=>n+t.minutes,0)
assert.ok(reviewMinutes<=20,'teto de revisão: '+reviewMinutes)
assert.ok(plan.some(t=>t.id==='ritual105'&&t.minutes===30),'ritual semanal no plano')
assert.equal(mentor.weekly105().due,true)
// Simulado recente alimenta o Analista e encerra a pendência da semana.
ctx.d.reports81=[{...report,closed81:Date.now(),result105:{pairs:[[1,3],[-1,3],[0,0],...Array.from({length:7},()=>[1,2])]}}]
const weekly=mentor.weekly105()
assert.equal(weekly.due,false)
assert.equal(weekly.sims[0].name,'LGPD')
assert.deepEqual([weekly.sims[0].net,weekly.sims[0].blank,weekly.sims[0].highErrors],[7,1,1])

// Versão e cache 10.5 nas três páginas.
for(const f of ['index.html','eca.html','digital.html'])
 assert.equal((fs.readFileSync(f,'utf8').match(/Versão 10\.5/g)||[]).length,2,f)
assert.match(fs.readFileSync('sw.js','utf8'),/10\.5-agentes-ritual-meta-discursiva-v1/)
console.log('Agentes 10.5 validados · ritual semanal, meta/mínimos, nota externa/espelho/reescrita, teto de revisão e data do auditor.')
