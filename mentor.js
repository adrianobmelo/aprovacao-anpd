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
const area=s=>s===8?'Proteção de Dados':s===7?'Regulação':s===6?'Direito Constitucional':s===5?'Ética Pública':s===4?'Português':s===3?'Direito Administrativo':subjects[s][0]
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
// Cargo 2 • identificadores estáveis por disciplina e número principal.
const syllabus83=[
 ['pt','Português','Interpretação|Tipos e gêneros|Ortografia|Coesão e verbos|Morfossintaxe|Reescrita|Correspondência oficial'],
 ['et','Ética pública','Ética e Decreto 1.171|Deveres e Lei 8.112|Conflitos e imparcialidade'],
 ['rg','Regulação','Estado e falhas de mercado|Lei 13.848|Governança|Intervenções|Agenda e participação|Planejamento|Monitoramento da agenda|Avaliação de resultados|Regulação responsiva|Agências e controle|Entidades federais|Transformação digital|LINDB, arts. 20 a 30|Liberdade econômica'],
 ['ab','Direito Administrativo básico','Fontes e princípios|Atos e decadência|Agentes públicos|Poderes|Regime jurídico|Organização|Controle e improbidade|Processo administrativo|Competência|Acesso à informação|Dirigentes de agências'],
 ['pb','Proteção e plataformas','Direitos fundamentais|LGPD|Proteção de menores|Marco Civil e plataformas|ANPD e regimento'],
 ['cf','Constitucional','Ciclos constitucionais|Classificações|Poder constituinte|Controle de constitucionalidade|Interpretação|Direitos fundamentais|Administração pública|Finanças e ordem econômica'],
 ['ae','Direito Administrativo específico','Atos administrativos|Controle e responsabilização|Agentes públicos|Regime jurídico|Agências|Processo administrativo|Poderes e deveres|Fiscalização e processo sancionador|Dosimetria'],
 ['lg','Proteção de dados','Fundamentos e alcance|Bases legais|Direitos dos titulares|Agentes e responsabilidade|Governança e segurança|Transferências internacionais|Poder público|Fiscalização e sanções|Incidentes|Dados de crianças e adolescentes|Enunciado ANPD 1/2023',0],
 ['ec','ECA Digital','Histórico|Fundamentos e proteção integral|Desenvolvimento e riscos|Medidas de proteção|Aferição de idade|Supervisão parental|Publicidade|Design persuasivo|Violências digitais|Inteligência artificial',1],
 ['dd','Direito Digital','Sociedade da informação|Marco Civil|Decretos 12.975 e 12.976|Civil e consumidor|Processo eletrônico|Inteligência artificial',2]
].map(([code,title,list,subject],i)=>({code,title,subject,block:i<5?'Básicos':'Específicos',items:list.split('|').map((name,j)=>({id:code+(j+1),text:(j+1)+'. '+name}))}))
let filter83='Todos',jump83=location.hash==='#edital83'
function dashboard83(box,rows,previous){
 const root=document.createElement('details')
 root.id='edital83'
 root.open=jump83||!!previous?.open
 const opened=new Set([...previous?.querySelectorAll('details[open]')||[]].map(n=>n.dataset.code))
 const source=current===0?d:read(subjects[0][1])
 const marked=id=>source?.coverage83?.[id]===true
 const all=syllabus83.flatMap(g=>g.items)
 const count=items=>items.filter(t=>marked(t.id)).length
 function draw(){
  const total=count(all)
  const meter=(name,items)=>'<div><b>'+name+'</b><br>'+count(items)+' / '+items.length+'<progress aria-label="'+name+'" max="'+items.length+'" value="'+count(items)+'"></progress></div>'
  root.innerHTML='<summary>Edital · Direito · '+total+'/'+all.length+' estudados · '+Math.round(total*100/all.length)+'%</summary>'+
   '<div class="meters83">'+['Básicos','Específicos'].map(b=>meter(b,syllabus83.filter(g=>g.block===b).flatMap(g=>g.items))).join('')+'</div>'+
   '<p>Marque após revisar os subitens do <a target="_blank" rel="noopener" href="https://cdn.cebraspe.org.br/concursos/ANPD_26/arquivos/377D9A2E4AD60C674546E6DD5AA50A1989AFE4FCADDB7868CEB38F4B39233F02.pdf#page=53">edital de abertura</a>. Cada tópico principal vale uma unidade. A cobertura é declarada e acompanha o backup da LGPD.</p>'+
   (current?'<p><a href="./#edital83">Editar marcações na LGPD</a></p>':'')+
   '<div class="filters83">'+['Todos','Pendentes','Básicos','Específicos'].map(f=>'<button data-filter="'+f+'" aria-pressed="'+(f===filter83)+'">'+f+'</button>').join('')+'</div>'+
   '<div role="status">'+(all.length-total)+' tópicos pendentes no edital</div>'+
   syllabus83.map(g=>{
    if(!['Todos','Pendentes',g.block].includes(filter83))return ''
    const items=g.items.filter(t=>filter83!=='Pendentes'||!marked(t.id))
    if(!items.length)return ''
    const row=rows.find(x=>x.s===g.subject)
    const r=row?.stats.recent
    const metric=row?'<p>'+ (subjects[g.subject][3]-row.remaining.length)+'/'+subjects[g.subject][3]+' aulas · '+(r.n?'Saldo '+r.net+' em '+r.n+' itens recentes · '+'acertos '+r.hits+', erros '+r.errors+', em branco '+r.blank+'. '+row.stats.advice:'Sem tentativas nesta disciplina.')+'</p>':''
    return '<details data-code="'+g.code+'" '+(opened.has(g.code)?'open':'')+'><summary>'+g.title+' · '+count(g.items)+'/'+g.items.length+'</summary>'+metric+
     items.map(t=>'<label><input type="checkbox" data-item="'+t.id+'" '+(marked(t.id)?'checked ':'')+(current?'disabled':'')+'>'+t.text+'</label>').join('')+'</details>'
   }).join('')+
   '<p><small>O saldo considera até 20 tentativas por disciplina com curso no app. Acerto soma um ponto, erro desconta um e branco vale zero. O resultado não estima a nota da prova nem o domínio de cada subitem.</small></p>'
  root.querySelectorAll('[data-code]').forEach(n=>n.ontoggle=()=>{if(root.contains(n))n.open?opened.add(n.dataset.code):opened.delete(n.dataset.code)})
  root.querySelectorAll('[data-filter]').forEach(n=>n.onclick=()=>{filter83=n.dataset.filter;draw();root.querySelector('[aria-pressed=true]').focus()})
  if(!current)root.querySelectorAll('[data-item]').forEach(n=>n.onchange=()=>{
   const id=n.dataset.item,old=d.coverage83
   const group=n.closest('details').dataset.code
   opened.add(group)
   d.coverage83=Object.fromEntries(all.filter(t=>t.id===id?n.checked:marked(t.id)).map(t=>[t.id,true]))
   if(!save()){if(old===undefined)delete d.coverage83;else d.coverage83=old}
   draw()
   box.querySelector('#mapa84')?.dispatchEvent(new Event('sync84'))
   const focus=root.querySelector('[data-item="'+id+'"]')||root.querySelector('[data-code="'+group+'"] summary')||root.querySelector('[aria-pressed=true]')
   focus.focus({preventScroll:true})
  })
 }
 root.addEventListener('refresh84',draw)
 draw()
 box.append(root)
 if(jump83){jump83=false;requestAnimationFrame(()=>root.scrollIntoView({block:'center'}))}
}
function read(k){
 try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{warning=true;return {}}
}
function sync(){
 const saved=read(storage)
 const done=saved.day===dateKey()&&Array.isArray(saved.done)?saved.done.filter(t=>t&&Number.isInteger(t.s)&&(subjects[t.s]||t.s===3||t.s===4||t.s===5||t.s===6||t.s===7||t.s===8)&&Object.hasOwn(kindLabel,t.kind)&&Number.isInteger(t.minutes)&&t.minutes>0&&t.minutes<=240&&typeof t.id==='string'&&typeof t.title==='string'):[]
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
  const now=Date.now(),cards=memoriaANPD.queue(s,data,now)
  const due=cards.filter(c=>c.due<=now).sort(memoriaANPD.sort)
  const misses=new Map()
  if(Array.isArray(data.attempts6))for(const a of data.attempts6.slice(-50)){
   if(Array.isArray(a)&&a[1]===-1&&Number.isInteger(a[0]))misses.set(a[0],(misses.get(a[0])||0)+1)
  }
  const repeats=coordenadorANPD.pending(data).filter(id=>misses.get(id)>=2).length
  const errors=data.run?0:coordenadorANPD.pending(data).length
  const rank=remaining.length/count+(resume ? .35 : 0)+stats.weight
  return {cards,repeats,studied:count-remaining.length,sim:!!data.run?.sheet81,ready:!data.run&&recent.n>=10&&coordenadorANPD.seen(data).size===0, running:!!data.run,writing:corretorANPD.priority(data,k),name,s,due,errors,remaining,resume,next:resume?data.last:remaining[0],rank,net,stats,n:recent.n,order:(s+3-rotation)%3}
 }).sort((a,b)=>b.rank-a.rank||a.order-b.order)
}
const adminAgenda=()=>cursoAdm.agenda(current===0?d:read(subjects[0][1]),Date.now())
const ptAgenda=()=>cursoPT.agenda(current===0?d:read(subjects[0][1]),Date.now())
const cfAgenda=()=>cursoCF.agenda(current===0?d:read(subjects[0][1]),Date.now())
const rgAgenda=()=>cursoRG.agenda(current===0?d:read(subjects[0][1]),Date.now())
const pbAgenda=()=>cursoPB.agenda(current===0?d:read(subjects[0][1]),Date.now())
const etAgenda=()=>cursoET.agenda(current===0?d:read(subjects[0][1]),Date.now())
// 10.5 · Ritual semanal: um simulado por semana alimenta o Analista com
// líquido, brancos e confiança por disciplina. Reaproveita reports81 (com
// result105) e o último simulado de cada curso; nada é lançado em duplicidade
// no histórico — o coordenador continua sendo quem registra as tentativas.
const curso105=()=>[[cursoPT,4,'Português'],[cursoET,5,'Ética Pública'],[cursoCF,6,'Direito Constitucional'],[cursoRG,7,'Regulação'],[cursoPB,8,'Proteção de Dados']]
function weekly105(now=Date.now()){
 const since=now-7*86400000,entries=[],all=[]
 subjects.forEach(([name,k],s)=>{
  const data=s===current?d:read(k)
  for(const r of Array.isArray(data.reports81)?data.reports81:[]){
   if(!(r.closed81>=now-28*86400000))continue
   const pairs=r.result105?.pairs||(s===current&&Array.isArray(r.ids)&&Array.isArray(r.sheet81)?r.ids.map((id,j)=>[r.sheet81[j][0]===2||r.sheet81[j][0]===null?0:'CE'[r.sheet81[j][0]]===bank[id]?.[0]?1:-1,r.sheet81[j][1]]):null)
   if(pairs){all.push({name,s,at:r.closed81,pairs});if(r.closed81>=since)entries.push({name,s,at:r.closed81,pairs})}
  }
 })
 const base=current===0?d:read(subjects[0][1])
 for(const [curso,s,name] of curso105()){
  const last=curso.lastResult?.(base)
  if(last){all.push({name,s,at:last.at||0,pairs:last.pairs});if(last.at>=since)entries.push({name,s,at:last.at,pairs:last.pairs})}
 }
 let exam=null
 try{
  const x=typeof prova88!=='undefined'?prova88.read():null
  if(x&&prova88.valid(x)&&(x.finished||x.end<=now)){
   const values=x.a.map((a,j)=>a?a===prova88.bank88[j][0]?1:-1:0)
   exam=analistaANPD.exam(values.slice(0,50),values.slice(50))
  }
 }catch{exam=null}
 const sims=analistaANPD.sims(entries)
 const weakest=analistaANPD.sims(all).sort((a,b)=>a.net/Math.max(1,a.n)-b.net/Math.max(1,b.n))[0]
 const rotation=[0,1,2,4,5,6,7,8][Math.abs(week82())%8]
 const targetS=weakest?all.find(e=>e.name===weakest.name).s:rotation
 return {entries,sims,exam,due:!entries.length,targetS,targetName:area(targetS)}
}
// 10.5 · Teto de revisão: no máximo um terço do orçamento do dia (mínimo
// 10 min) vai para revisões de memória; o restante da fila volta amanhã,
// para a revisão não expulsar aula nova, erros e prática do plano.
const reviewCap105=minutes=>Math.max(10,Math.floor(minutes/3))
function plan(data=context(),adm=adminAgenda(),pt=ptAgenda(),et=etAgenda(),cf=cfAgenda(),rg=rgAgenda(),pb=pbAgenda()){
 const items=[]
 let left=state.minutes-spent(),reviewLeft=reviewCap105(state.minutes)-state.done.filter(t=>t.kind==='review').reduce((n,t)=>n+t.minutes,0)
 function add(x,kind,title,reason,limit,idOverride){
  const id=idOverride||x.s+'-'+kind
  if(left<=0||state.done.some(t=>t.id===id))return
  if(kind==='review'&&reviewLeft<=0)return
  const minutes=Math.min(left,limit,kind==='review'?reviewLeft:Infinity)
  if(kind==='review')reviewLeft-=minutes
  items.push({id,s:x.s,kind,title,reason,minutes,next:x.next,proposal:kind==='write'?x.writing?.id:undefined})
  left-=minutes
 }
 const due=data.concat(adm.running?[]:[adm],pt.running?[]:[pt],et.running?[]:[et],cf.running?[]:[cf],rg.running?[]:[rg],pb.running?[]:[pb]).filter(x=>x.due.length).sort((a,b)=>memoriaANPD.sort(a.due[0],b.due[0]))
 const errors=data.filter(x=>x.errors).sort((a,b)=>b.repeats-a.repeats||b.stats.highErrors-a.stats.highErrors||b.errors-a.errors)
 const learning=data.filter(x=>x.next)
 const first=learning[0]||data[0]
 const why=x=>x.n>=5?'Saldo de '+x.net+' nos últimos '+x.n+' itens.':'Prioridade por avanço no curso e rodízio diário.'
 const study=x=>add(x,'lesson',(x.resume?'Retomar':'Estudar')+' aula '+String(x.next-2).padStart(2,'0'),(x.resume?'Continue do ponto em que parou. ':'Comece pela lei seca. ')+why(x),state.minutes<45?15:35)
 if(pb.running)add(pb,'practice','Retomar simulado de Proteção de Dados','Continue a partir da próxima questão.',15)
 if(rg.running)add(rg,'practice','Retomar simulado de Regulação','Continue a partir da próxima questão.',15)
 if(cf.running)add(cf,'practice','Retomar simulado de Constitucional','Continue a partir da próxima questão.',15)
 if(et.running)add(et,'practice','Retomar simulado de Ética','Continue a partir da próxima questão.',10)
 if(pt.running)add(pt,'practice','Retomar simulado de Português','Continue a partir da próxima questão sem perder as respostas.',15)
 if(adm.running)add(adm,'practice','Retomar treino aberto','Continue a sequência administrativa salva.',10)
 for(const x of due)add(x,'review','Revisar de memória',(x.due[0].strong?'Erro com confiança alta. ':x.due[0].grade===0?'Falha na última revisão. ':'')+x.due.length+' pendente(s). Comece pelo cartão de maior risco, agendado para '+new Date(x.due[0].due).toLocaleDateString('pt-BR')+'. Teto de revisão de hoje: '+reviewCap105(state.minutes)+' min no total; o que passar volta amanhã.',Math.min(15,Math.ceil(x.due.length/5)*5))
 for(const x of errors)add(x,'errors','Refazer itens pendentes',(x.repeats?x.repeats+' item(ns) com erros repetidos nas últimas 50 tentativas. ':'')+(x.stats.highErrors?x.stats.highErrors+' erro(s) entre as últimas '+x.stats.highN+' respostas de confiança alta. ':'')+x.errors+' disponíveis no caderno (até 5 por bloco). Volte ao artigo e explique a causa de cada erro.',Math.min(15,x.errors*5))
 const weekly=weekly105()
 if(weekly.due&&state.minutes>=60&&left>=30&&!data.some(x=>x.running)&&![adm,pt,et,cf,rg,pb].some(x=>x.running))
  add({s:weekly.targetS,next:undefined},'practice','Ritual semanal · simulado de '+weekly.targetName,'Nenhum simulado nos últimos 7 dias. Faça 20 itens com confiança marcada; o relatório de líquido, brancos e confiança alimenta o Analista de Desempenho.',30,'ritual105')
 const adminLesson=()=>add(adm,'lesson','Estudar próximo tópico','Continue a partir do primeiro tópico sem marcação de estudo.',15)
 const adminFirst=adm.studied&&Math.floor(Date.now()/86400000)%4===0
 if(adm.next&&!adm.running&&!adm.due.length&&adminFirst)adminLesson()
 const etLesson=et.next&&!et.running&&!et.due.length
 const studyET=()=>add(et,'lesson','Estudar Ética Pública','Leia a norma, analise o caso e justifique sua decisão.',15)
 const earlyET=et.studied&&Math.floor(Date.now()/86400000)%4===2
 if(etLesson&&earlyET)studyET()
 const ptLesson=pt.next&&!pt.running&&!pt.due.length
 const studyPT=()=>add(pt,'lesson','Estudar Português','Leia o exemplo, explique a regra de memória e resolva uma questão.',15)
 const earlyPT=pt.studied&&Math.floor(Date.now()/86400000)%4===1
 if(ptLesson&&earlyPT)studyPT()
 const target=data.filter(x=>x.writing).sort((a,b)=>a.writing.n-b.writing.n)[0]
 if(target&&left>=15)add(target,'write','Reescrever · '+target.writing.title,'Última estimativa '+target.writing.n.toFixed(2).replace('.',',')+'/20. '+target.writing.reason,25)
 const finalWeeks=week82()>=9&&week82()<16
 if(learning.length&&!finalWeeks)study(first)
 const practice=x=>{
  if(x.errors)return
  const suggest=x.ready&&left>=15
  add(x,'practice',x.sim?'Retomar simulado':x.running?'Retomar treino aberto':suggest?'Simulado rápido · 10 itens':'Cebraspe · treino autoral',why(x)+' '+x.stats.advice,suggest?15:25)
 }
 if(adm.next&&!adm.running&&!adm.due.length&&!adminFirst)adminLesson()
 if(pb.next&&!pb.running&&!pb.due.length)add(pb,'lesson','Estudar Proteção de Dados','Leia a lei seca, identifique a base legal e resolva os itens.',15)
 if(rg.next&&!rg.running&&!rg.due.length)add(rg,'lesson','Estudar Regulação','Leia a lei seca, identifique a falha de mercado e resolva os itens.',15)
 if(cf.next&&!cf.running&&!cf.due.length)add(cf,'lesson','Estudar Direito Constitucional','Leia o dispositivo ou a referência doutrinária e resolva os itens.',15)
 if(ptLesson&&!earlyPT)studyPT()
 if(etLesson&&!earlyET)studyET()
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
 saveMentor();active=null;if((t.s===4||t.s===5||t.s===6||t.s===7||t.s===8)&&main.querySelector(".cursoPT"))return sairPT();if(t.s===3&&main.querySelector('.curso952'))return cursoAdm.exit();if(main.querySelector('#mentor'))render();else page(0)
}
function openBlock(t){
 if(state.day!==dateKey()){sync();render();return}
 if(t.id==='ritual105'){
  active=t
  if(t.s>=4){if(current!==0){location.assign('./#mentor-'+t.id);return}
   const openCourse=t.s===8?abrirPB:t.s===7?abrirRG:t.s===6?abrirCF:t.s===5?abrirET:abrirPT
   openCourse('exam');return}
  if(t.s!==current){location.assign(subjects[t.s][2]+'#mentor-'+t.id);return}
  simuladoANPD.start(20);return
 }
 if((t.s===4||t.s===5||t.s===6||t.s===7||t.s===8)){
  if(current!==0){location.assign('./#mentor-'+t.id);return}
  active=t
  const openCourse=t.s===8?abrirPB:t.s===7?abrirRG:t.s===6?abrirCF:t.s===5?abrirET:abrirPT
  openCourse(t.kind==='practice'?'exam':t.kind,t.kind==='review'?(t.s===8?pbAgenda():t.s===7?rgAgenda():t.s===6?cfAgenda():t.s===5?etAgenda():ptAgenda()).due[0]?.id:t.next)
  return
 }
 if(t.s===3){
  if(current!==0){location.assign('./#mentor-'+t.id);return}
  active=t
  cursoAdm.guide(t)
  return
 }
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
 const courseRoot=main.querySelector('.cursoPT')
 if(courseRoot&&active?.s!==Number(courseRoot.dataset.subject||4)){active=null;return}
 if(main.querySelector('.curso952')&&active?.s!==3)return
 const home=main.querySelector(':scope > .hero')
 if(!home){
  if((active?.s===4||active?.s===5||active?.s===6||active?.s===7||active?.s===8)&&!main.querySelector(".cursoPT"))active=null
  if(active?.s===3&&!main.querySelector('.curso952'))active=null
  if(active&&!main.querySelector('.mentorReturn')){
   const bar=document.createElement('div')
   bar.className='mentorReturn'
   bar.innerHTML='<b>'+kindLabel[active.kind]+' · '+active.minutes+' min</b><button>Voltar ao plano</button><button class="primary">Concluir bloco</button>'
   bar.children[1].onclick=()=>(active?.s===4||active?.s===5||active?.s===6||active?.s===7||active?.s===8)?sairPT():active?.s===3?cursoAdm.exit():page(0)
   bar.children[2].onclick=()=>finishBlock(active)
   main.prepend(bar)
  }
  return
 }
 active=null
 let box=main.querySelector('#mentor')
 if(!box){box=document.createElement('section');box.id='mentor';box.setAttribute('aria-label','Mentor Estratégico');home.before(box)}
 const rows=context(),adm=adminAgenda(),pt=ptAgenda(),et=etAgenda(),cf=cfAgenda(),rg=rgAgenda(),pb=pbAgenda(),tasks=plan(rows,adm,pt,et,cf,rg,pb),all=state.done.concat(tasks)
 const first=tasks[0]
 const planned=all.reduce((sum,t)=>sum+t.minutes,0)
 const row=(t,i)=>'<li><button class="mentorCheck" aria-pressed="'+(i<state.done.length)+'" aria-label="'+(i<state.done.length?'Desmarcar':'Concluir')+' bloco '+(i+1)+'">'+(i<state.done.length?'✓':i+1)+'</button><div><small>'+area(t.s)+' · '+t.minutes+' min</small><b>'+safe(t.title)+'</b>'+(i<state.done.length?'':('<small>'+t.reason+'</small>'))+'</div>'+(i<state.done.length?'':'<button class="goMentor">Abrir</button>')+'</li>'
 const previous=document.createElement('div')
 for(const el of box.querySelectorAll(':scope > details[id]')){const copy=document.createElement('details');copy.id=el.id;copy.open=el.open;previous.append(copy)}
 const previous83=box.querySelector('#edital83')
 const wasOpen=box.querySelector("#integrado82")?.open
 const performanceOpen=box.querySelector('#performanceANPD')?.open
 const expanded=box.querySelector('details')?.open
 box.innerHTML='<div class="mentorTop"><div><h2>Mentor Estratégico</h2><small>'+state.day+' · '+spent()+' de '+planned+' min planejados concluídos</small></div><select aria-label="Tempo disponível hoje">'+budgets.map(m=>'<option '+(m===state.minutes?'selected ':'')+(m<spent()?'disabled ':'')+'value="'+m+'">'+m+' min</option>').join('')+'</select></div>'+
 (first?'<div class="nextMentor"><div><small>Próximo bloco · '+first.minutes+' min</small><h3>'+area(first.s)+' · '+first.title+'</h3><p>'+first.reason+'</p></div><button class="primary">Iniciar bloco</button></div>':'<p role="status">Plano de hoje concluído. Revise suas anotações ou encerre por hoje.</p>')+
 '<details '+(expanded?'open':'')+'><summary>Plano diário · '+state.done.length+' de '+all.length+' blocos</summary><ol>'+all.map(row).join('')+'</ol><small>Marque cada bloco após estudar. Os minutos são estimativas. O plano prioriza revisões vencidas, erros, aulas e prática. Ele se ajusta ao voltar ao início e recomeça a cada dia. O tempo escolhido é um limite e fica salvo neste dispositivo. Se houver um treino aberto, termine-o antes de iniciar outro.</small></details>'+
 (warning?'<p role="alert">Não foi possível acessar todos os dados locais. Confira o armazenamento do navegador.</p>':'')
 box.insertAdjacentHTML('beforeend','<details id="retencao955"><summary>Estudo e retenção nas nove disciplinas</summary><p>Estudo conta aulas ou tópicos marcados. Retenção estável estima cartões com estabilidade de pelo menos 21 dias, lembrança prevista de 90% ou mais e última avaliação boa ou fácil.</p>'+rows.concat(adm,pt,et,cf,rg,pb).sort((a,b)=>a.s-b.s).map(x=>'<p><b>'+area(x.s)+'</b><br>'+x.studied+' '+(x.s===3?'tópicos':'aulas')+' marcados · '+x.due.length+' revisões pendentes · '+x.cards.filter(c=>c.stable).length+' de '+x.cards.length+' cartões estáveis</p>').join('')+'</details>')
 const weekly=weekly105()
 box.insertAdjacentHTML('beforeend','<details id="ritual105" '+(previous.querySelector('#ritual105')?.open?'open':'')+'><summary>Ritual semanal · simulado · '+(weekly.due?'pendente':'feito nos últimos 7 dias')+'</summary><p>'+(weekly.due?'Nenhum simulado registrado nos últimos 7 dias. Disciplina sugerida: <b>'+weekly.targetName+'</b> (menor líquido recente ou rodízio da semana). Com 60 min ou mais no orçamento, o ritual entra no plano diário como bloco de 30 min.':'Simulado da semana registrado. O relatório por disciplina está no Analista de Desempenho, logo abaixo.')+'</p><p><small>O relatório mostra líquido, brancos, erros com confiança alta e acertos com confiança baixa por disciplina. Simulados de curso não coletam confiança. A prova integral de 120 itens continua no painel próprio e alimenta os mínimos e a meta do Analista ao ser encerrada.</small></p></details>')
 box.insertAdjacentHTML('beforeend',analistaANPD.panel(rows,performanceOpen,{sims:weekly.entries,exam:weekly.exam}))
 box.insertAdjacentHTML('beforeend','<button class="auditLink">Consultar Auditor Jurídico</button>')
 integrated82(box,wasOpen)
 dashboard83(box,rows,previous83)
 for(const mount of etapasANPD)mount({box,current,subjects,syllabus83,read,previous,rows})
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
globalThis.mentorANPD={plan,context,weekly105,reviewCap105}
cursoAdm.init(syllabus83)
sync()
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.id!=='mentor'&&n.className!=='mentorReturn')))render()}).observe(main,{childList:true})
render()
if(location.hash.startsWith('#mentor-')){
 const task=plan().find(t=>(t.s===current||(t.s===3||t.s===4||t.s===5||t.s===6||t.s===7||t.s===8)&&current===0)&&'#mentor-'+t.id===location.hash)
 window.history.replaceState(null,'',location.pathname+location.search)
 if(task)openBlock(task)
}
function refresh(){
 if(document.hidden)return
 if(state.day!==dateKey()||!warning)sync()
 if(main.querySelector(':scope > .hero'))render()
}
window.addEventListener('pageshow',refresh)
window.addEventListener('storage',refresh)
document.addEventListener('visibilitychange',refresh)
setInterval(()=>{if(state.day!==dateKey())refresh()},30000)
})()
