// Mentor Estratégico • decisões locais, sem transmissão do histórico.
;(()=>{
const subjects=[
 ['LGPD','anpd-1','./',13],
 ['ECA Digital','anpd-eca-1','./eca.html',19],
 ['Direito Digital','anpd-digital-1','./digital.html',24]
]
const current=subjects.findIndex(s=>s[1]===key)
subjects[current][3]=course.length
const budgets=[15,30,45,60,90,120,150,180,240]
const storage='anpd-mentor-v1'
const dateKey=()=>new Date().toLocaleDateString('pt-BR')
const kindLabel={review:'Revisão',errors:'Caderno de erros',lesson:'Aula',practice:'Questões',write:'Discursiva'}
let state={},warning=false,active=null
// Trilha de Direito. A janela consultada não altera o plano nem o histórico.
const start82=Date.UTC(2026,11,28)
function week82(now=new Date()){
 return Math.floor((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-start82)/604800000)
}
const route82=[
 ['Fundamentos e bases legais','LGPD, arts. 1º a 11 • Constituição, art. 5º, LXXIX','Compare finalidade e base legal. Como justificar uma coleta pelo Estado?',0],
 ['Crianças e adolescentes','LGPD, art. 14 • ECA Digital • Enunciado ANPD 1/2023','Explique como avaliar o melhor interesse ao criar uma conta infantil.',1],
 ['Transparência e privacidade','LAI, arts. 11, 24 e 31 • LGPD, arts. 23 a 32 • Administrativo 10 e Proteção 2.12','Um cidadão pede uma folha de pagamento com CPF. O que divulgar e o que ocultar?',0],
 ['Agências reguladoras','Lei 13.848, art. 6º • Lei 9.986 • Lei 15.352, art. 12 • LGPD, art. 55-D','Compare a redação da LGPD com as regras de transição antes de responder sobre mandatos.',0],
 ['Fiscalização e sanções','LGPD, art. 52, § 3º • Resoluções ANPD 1/2021 e 4/2023 • Administrativo específico 8 e 9','Um servidor divulga um cadastro. Separe a resposta ao órgão da apuração individual pela LAI, art. 32, e pelas Leis 8.112 e 8.429.',0],
 ['Responsabilidade de plataformas','Marco Civil, arts. 10 a 15 e 19 • ECA Digital • Tema 987 do STF','Diferencie guarda de registros e responsabilidade pelo conteúdo. Confira a tese atual antes de corrigir.',2],
 ['Processo administrativo','Lei 9.784, arts. 11 a 21, 49-A a 49-G e 53 a 55 • Ética 3.2 e Administrativo 8.1','Compare impedimento e suspeição. Depois explique delegação, decisão coordenada e invalidação de atos.',0],
 ['Ética e responsabilidade','Lei 8.112, arts. 116 e 117 • Lei 12.813, arts. 3º a 5º, 8º e 10 • Lei 9.986, art. 8º','Compare conflito de interesses e quarentena. Confira a Lei 8.429 e o julgamento das ADIs 7156 e 7236 antes de revisar prescrição.',0],
 ['Atos e controle','Constituição, art. 37 • Lei 9.784, arts. 53 a 55 • Administrativo específico 1.21','Diferencie anulação, revogação e convalidação em um ato da ANPD.',0],
 ['Revisão de temas comuns','Leis 9.784, 8.112 e 13.848','Refaça itens de agências reguladoras. Justifique cada erro pelo artigo correspondente.',0],
 ['Incidentes e pequenos agentes','LGPD, arts. 46 a 49 • Resoluções ANPD 15/2024 e 2/2022','Em um vazamento, identifique o responsável, o termo inicial e as condições para prazo diferenciado.',0],
 ['Transferência internacional','LGPD, arts. 33 a 36 • Resolução ANPD 19/2024','Justifique um mecanismo de transferência para um serviço em nuvem.',0],
 ['Plataformas e infância','ECA Digital • LGPD, art. 14 • Marco Civil','Analise os riscos de uma recomendação personalizada para adolescentes.',1],
 ['Erros recorrentes','Dispositivos dos itens errados mais de uma vez','Resolva sem consulta. Depois explique a exceção que mudou o gabarito.',2],
 ['Ensaio de prova','Artigos associados aos erros do último treino','Use uma prova completa externa. Reserve tempo para os dois textos e registre o saldo por bloco.',0],
 ['Revisão final','Prazos, competências e exceções do caderno de erros','Releia só os trechos que ainda confundem. Refaça os itens críticos e revise a logística da prova.',0]
]
let preview82=null
function integrated82(box,wasOpen){
 const today=week82(),pick=Math.max(0,Math.min(15,preview82??today))
 const [title,law,task,s]=route82[pick]
 const date=n=>new Date(start82+(pick*7+n)*86400000).toLocaleDateString('pt-BR',{timeZone:'UTC',day:'2-digit',month:'2-digit'})
 const label=today<0?'Pré-estudo':today>15?'Ciclo encerrado':preview82!=null&&pick!==today?'Consulta':'Semana atual'
 const plan=document.createElement('details')
 plan.id='integrado82'
 plan.open=!!wasOpen
 plan.innerHTML='<summary>Direito · '+label+' · '+(pick+1)+'/16 · '+title+'</summary>'+
 '<p><b>'+date(0)+' a '+date(6)+'</b> · '+(pick<9?'Base e específicos':'Revisão e prática')+'</p>'+
 '<button data-back '+(!pick?'disabled':'')+'>Anterior</button> <button data-now>Hoje</button> <button data-next '+(pick===15?'disabled':'')+'>Próxima</button>'+
 '<p><b>Lei seca primeiro</b><br>'+law+'</p><p><b>Proposta de escrita da semana</b><br>'+task+'</p>'+
 '<p>Pratique Português diariamente. Reserve mais tempo para os específicos, incluindo Constitucional. '+(pick<9?'Faça uma leitura comum e explique o que muda em cada disciplina.':'Comece pelos temas comuns e erros repetidos. Compare o gabarito definitivo com a norma vigente. Escreva após as questões.')+'</p>'+
 '<button data-subject>Abrir '+subjects[s][0]+'</button> <button data-write>Oficina da disciplina atual</button>'+
 '<p><small>Roteiro complementar. Use material externo para as disciplinas ausentes. A consulta não marca aulas nem soma minutos. Prova prevista em 18/04/2027 · <a target="_blank" rel="noopener" href="https://cdn.cebraspe.org.br/concursos/ANPD_26/arquivos/377D9A2E4AD60C674546E6DD5AA50A1989AFE4FCADDB7868CEB38F4B39233F02.pdf">Edital de abertura</a></small></p>'
 box.append(plan)
 for(const [name,value] of [['back',pick-1],['now',null],['next',pick+1]])plan.querySelector('[data-'+name+']').onclick=()=>{
  preview82=value
  plan.remove()
  integrated82(box,true)
  box.querySelector('#integrado82 summary').focus()
 }
 plan.querySelector('[data-subject]').onclick=()=>s===current?library():location.assign(subjects[s][2])
 plan.querySelector('[data-write]').onclick=()=>page(4)
}
function read(k){
 try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{warning=true;return {}}
}
function sync(){
 const saved=read(storage)
 const done=saved.day===dateKey()&&Array.isArray(saved.done)?saved.done.filter(t=>t&&Number.isInteger(t.s)&&subjects[t.s]&&Object.hasOwn(kindLabel,t.kind)&&Number.isInteger(t.minutes)&&t.minutes>0&&t.minutes<=240&&typeof t.id==='string'&&typeof t.title==='string'):[]
 state={day:dateKey(),minutes:budgets.includes(saved.minutes)?saved.minutes:60,done}
}
function saveMentor(){
 try{localStorage.setItem(storage,JSON.stringify(state))}catch{warning=true}
}
const spent=()=>state.done.reduce((sum,t)=>sum+t.minutes,0)
function context(){
 const day=new Date(),rotation=Math.floor(Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())/86400000)%3
 return subjects.map(([name,k,url,count],s)=>{
  const data=s===current?d:read(k)
  const done=data.done||{},ids=Array.from({length:count},(_,i)=>i+3)
  const remaining=ids.filter(i=>!done[i])
  const resume=remaining.includes(data.last)
  const stats=analistaANPD.analyze(data)
  const {recent}=stats,net=recent.net
  const due=memoriaANPD.entries(s,data)
  const errors=data.run?0:coordenadorANPD.pending(data).length
  const rank=remaining.length/count+(resume ? .35 : 0)+stats.weight
  return {sim:!!data.run?.sheet81,ready:!data.run&&recent.n>=10&&coordenadorANPD.seen(data).size===0, running:!!data.run,writing:corretorANPD.priority(data,k),name,s,due,errors,remaining,resume,next:resume?data.last:remaining[0],rank,net,stats,n:recent.n,order:(s+3-rotation)%3}
 }).sort((a,b)=>b.rank-a.rank||a.order-b.order)
}
function plan(data=context()){
 const items=[]
 let left=state.minutes-spent()
 function add(x,kind,title,reason,limit){
  const id=x.s+'-'+kind
  if(left<=0||state.done.some(t=>t.id===id))return
  const minutes=Math.min(left,limit)
  items.push({id,s:x.s,kind,title,reason,minutes,next:x.next,proposal:kind==='write'?x.writing?.id:undefined})
  left-=minutes
 }
 const due=data.filter(x=>x.due.length).sort((a,b)=>memoriaANPD.sort(a.due[0],b.due[0]))
 const errors=data.filter(x=>x.errors).sort((a,b)=>b.errors-a.errors)
 const learning=data.filter(x=>x.next)
 const first=learning[0]||data[0]
 const why=x=>x.n>=5?'Saldo de '+x.net+' nos últimos '+x.n+' itens.':'Prioridade por avanço no curso e rodízio diário.'
 const study=x=>add(x,'lesson',(x.resume?'Retomar':'Estudar')+' aula '+String(x.next-2).padStart(2,'0'),(x.resume?'Continue do ponto em que parou. ':'Comece pela lei seca. ')+why(x),state.minutes<45?15:35)
 for(const x of due)add(x,'review','Revisar de memória',x.due.length+' pendente(s). Comece pelo cartão de maior risco, agendado para '+new Date(x.due[0].due).toLocaleDateString('pt-BR')+'.',Math.min(15,Math.ceil(x.due.length/5)*5))
 for(const x of errors)add(x,'errors','Refazer itens pendentes',x.errors+' disponíveis no caderno (até 5 por bloco). Volte ao artigo e explique a causa de cada erro.',Math.min(15,x.errors*5))
 const target=data.filter(x=>x.writing).sort((a,b)=>a.writing.n-b.writing.n)[0]
 if(target&&left>=15)add(target,'write','Reescrever · '+target.writing.title,'Última estimativa '+target.writing.n.toFixed(2).replace('.',',')+'/20. '+target.writing.reason,25)
 const finalWeeks=week82()>=9&&week82()<16
 if(learning.length&&!finalWeeks)study(first)
 const practice=x=>{
  if(x.errors)return
  const suggest=x.ready&&left>=15
  add(x,'practice',x.sim?'Retomar simulado':x.running?'Retomar treino aberto':suggest?'Simulado rápido · 10 itens':'Cebraspe · treino autoral',why(x)+' '+x.stats.advice,suggest?15:25)
 }
 practice(first)
 if(finalWeeks&&learning.length)study(first)
 if(!target&&state.minutes>=90)add(first,'write','Escrever uma resposta','Defenda uma tese e justifique com o dispositivo estudado.',25)
 for(const x of learning.slice(1))study(x)
 for(const x of data)if(x!==first)practice(x)
 for(const x of data)if(!target&&(x!==first||state.minutes<90))add(x,'write','Treinar discursiva','Escreva uma resposta curta e confira a fundamentação.',25)
 return items
}
const main=document.querySelector('main')
function finishBlock(t){
 if(state.day!==dateKey()){sync();active=null;page(0);return}
 if(!state.done.some(x=>x.id===t.id)&&spent()+t.minutes<=state.minutes)state.done.push(t)
 saveMentor();active=null;if(main.querySelector('#mentor'))render();else page(0)
}
function openBlock(t){
 if(state.day!==dateKey()){sync();render();return}
 if(t.s!==current){location.assign(subjects[t.s][2]+'#mentor-'+t.id);return}
 active=t
 if(t.kind==='lesson')lesson(t.next)
 else if(t.kind==='write'&&current===0&&t.proposal!==undefined&&t.proposal!=='caso')write6(Number(t.proposal))
 else if(t.kind==='review')memoriaANPD.start()
 else if(t.kind==='practice'&&t.title==='Simulado rápido · 10 itens')simuladoANPD.start(10)
 else if(t.kind==='practice')especialistaCE.recommend()
 else if(t.kind==='errors')coordenadorANPD.errors()
 else page({review:5,errors:3,practice:3,write:4}[t.kind])
}
function render(){
 const home=main.querySelector('.hero')
 if(!home){
  if(active&&!main.querySelector('.mentorReturn')){
   const bar=document.createElement('div')
   bar.className='mentorReturn'
   bar.innerHTML='<b>'+kindLabel[active.kind]+' · '+active.minutes+' min</b><button>Voltar ao plano</button><button class="primary">Concluir bloco</button>'
   bar.children[1].onclick=()=>page(0)
   bar.children[2].onclick=()=>finishBlock(active)
   main.prepend(bar)
  }
  return
 }
 active=null
 let box=main.querySelector('#mentor')
 if(!box){box=document.createElement('section');box.id='mentor';box.setAttribute('aria-label','Mentor Estratégico');home.before(box)}
 const rows=context(),tasks=plan(rows),all=state.done.concat(tasks)
 const first=tasks[0]
 const planned=all.reduce((sum,t)=>sum+t.minutes,0)
 const row=(t,i)=>'<li><button class="mentorCheck" aria-pressed="'+(i<state.done.length)+'" aria-label="'+(i<state.done.length?'Desmarcar':'Concluir')+' bloco '+(i+1)+'">'+(i<state.done.length?'✓':i+1)+'</button><div><small>'+subjects[t.s][0]+' · '+t.minutes+' min</small><b>'+safe(t.title)+'</b>'+(i<state.done.length?'':('<small>'+t.reason+'</small>'))+'</div>'+(i<state.done.length?'':'<button class="goMentor">Abrir</button>')+'</li>'
 const wasOpen=box.querySelector("#integrado82")?.open
 const performanceOpen=box.querySelector('#performanceANPD')?.open
 const expanded=box.querySelector('details')?.open
 box.innerHTML='<div class="mentorTop"><div><h2>Mentor Estratégico</h2><small>'+state.day+' · '+spent()+' de '+planned+' min planejados concluídos</small></div><select aria-label="Tempo disponível hoje">'+budgets.map(m=>'<option '+(m===state.minutes?'selected ':'')+(m<spent()?'disabled ':'')+'value="'+m+'">'+m+' min</option>').join('')+'</select></div>'+
 (first?'<div class="nextMentor"><div><small>Próximo bloco · '+first.minutes+' min</small><h3>'+subjects[first.s][0]+' · '+first.title+'</h3><p>'+first.reason+'</p></div><button class="primary">Iniciar bloco</button></div>':'<p role="status">Plano de hoje concluído. Revise suas anotações ou encerre por hoje.</p>')+
 '<details '+(expanded?'open':'')+'><summary>Plano diário · '+state.done.length+' de '+all.length+' blocos</summary><ol>'+all.map(row).join('')+'</ol><small>Marque cada bloco após estudar. Os minutos são estimativas. O plano prioriza revisões vencidas, erros, aulas e prática. Ele se ajusta ao voltar ao início e recomeça a cada dia. O tempo escolhido é um limite e fica salvo neste dispositivo. Se houver um treino aberto, termine-o antes de iniciar outro.</small></details>'+
 (warning?'<p role="alert">Não foi possível acessar todos os dados locais. Confira o armazenamento do navegador.</p>':'')
 box.insertAdjacentHTML('beforeend',analistaANPD.panel(rows,performanceOpen))
 box.insertAdjacentHTML('beforeend','<button class="auditLink">Consultar Auditor Jurídico</button>')
 integrated82(box,wasOpen)
 box.querySelector('.auditLink').onclick=()=>page(6)
 box.querySelector('select').onchange=e=>{state.minutes=Number(e.target.value);saveMentor();render()}
 if(first)box.querySelector('.nextMentor button').onclick=()=>openBlock(first)
 box.querySelectorAll('li').forEach((li,i)=>{
  li.firstChild.onclick=()=>{
   if(i>=state.done.length)return finishBlock(all[i])
   state.done.splice(i,1);saveMentor();render()
  }
  const go=li.querySelector('.goMentor')
  if(go)go.onclick=()=>openBlock(all[i])
 })
}
sync()
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.id!=='mentor'&&n.className!=='mentorReturn')))render()}).observe(main,{childList:true})
render()
if(location.hash.startsWith('#mentor-')){
 const task=plan().find(t=>t.s===current&&'#mentor-'+t.id===location.hash)
 window.history.replaceState(null,'',location.pathname+location.search)
 if(task)openBlock(task)
}
function refresh(){
 if(document.hidden)return
 if(state.day!==dateKey()||!warning)sync()
 if(main.querySelector('.hero'))render()
}
window.addEventListener('pageshow',refresh)
window.addEventListener('storage',refresh)
document.addEventListener('visibilitychange',refresh)
setInterval(()=>{if(state.day!==dateKey())refresh()},30000)
})()
