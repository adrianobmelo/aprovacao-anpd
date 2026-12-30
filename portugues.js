// A agenda usa os mesmos tópicos do edital. Marcação, estimativa de memória e nota são independentes.
function criarCurso(aulas,fieldName,subject,name,heading){
 const topics=new Map(aulas.map(t=>[t.id,t]))
 const questions=new Map(aulas.flatMap(t=>t.questoes.map(([text,answer,why],i)=>[t.id+'/'+i,{topic:t.id,text,answer,why}])))
 const object=x=>!!x&&typeof x==='object'&&!Array.isArray(x)
 const count=n=>Number.isSafeInteger(n)&&n>=0&&n<Number.MAX_SAFE_INTEGER
 const date=n=>count(n)&&n<8640000000000000
 const choice=v=>['C','E','B'].includes(v)
 const field=id=>id.includes('.')?'parts84':'coverage83'
 const studied=(data,id)=>data?.[field(id)]?.[id]===true
 const empty=()=>({cards:{},items:{},runs:0})
 const examIds=n=>aulas.map(t=>t.id+'/'+(n%t.questoes.length))
 function validExam(x,n,complete){
  // Aceita simulado salvo antes da ampliação do curso: IDs conhecidos, um por aula, sem exigir a lista atual.
  if(!object(x)||!Array.isArray(x.ids)||!Array.isArray(x.answers)||!x.ids.length||x.ids.length>aulas.length)return false
  const seen=new Set()
  return x.ids.every(id=>questions.has(id)&&!seen.has(questions.get(id).topic)&&seen.add(questions.get(id).topic))&&
   (complete?x.answers.length===x.ids.length:x.answers.length<x.ids.length)&&x.answers.every(choice)
 }
 function valid(x){
  if(x===undefined)return true
  if(x?.draft!==undefined&&typeof x.draft!=='string')return false
  if(!object(x)||!object(x.cards)||!object(x.items)||!count(x.runs))return false
  if(x.run!==undefined&&!validExam(x.run,x.runs,false))return false
  if(x.runs?!validExam(x.last,x.runs-1,true):x.last!==undefined)return false
  if(x.last?.at105!==undefined&&!date(x.last.at105))return false
  return Object.entries(x.cards).every(([id,c])=>topics.has(id)&&object(c)&&
   Number.isFinite(c.s)&&c.s>0&&c.s<=36500&&Number.isFinite(c.difficulty)&&c.difficulty>=1&&c.difficulty<=10&&
   date(c.last)&&date(c.due)&&c.due>c.last&&[0,1,2,3].includes(c.grade)&&typeof c.strongError==='boolean'&&
   (c.leitura===undefined||c.leitura===true&&c.grade===0&&!c.strongError))&&
   Object.entries(x.items).every(([id,q])=>questions.has(id)&&object(q)&&[q.hits,q.errors,q.blank].every(count)&&
    count(q.hits+q.errors+q.blank)&&choice(q.last)&&q[q.last==='B'?'blank':questions.get(id).answer===q.last?'hits':'errors']>0)
 }
 function agenda(data,now=Date.now()){
  const x=data?.[fieldName],ok=valid(x),remaining=aulas.filter(t=>!studied(data,t.id))
  const cards=ok&&x?Object.entries(x.cards).map(([id,c])=>
   memoriaANPD.assess(subject===6?6:3,id,c.leitura?{due:c.due}:c,now)):[]
  return {s:subject,cards,due:cards.filter(c=>c.due<=now).sort(memoriaANPD.sort),running:ok&&!!x?.run,
   next:ok?remaining[0]?.id:undefined,studied:aulas.length-remaining.length}
 }
 function write(fn){
  return coordenadorANPD.persist(()=>fn(d[fieldName]??=empty()))
 }
 const state=()=>d[fieldName]??empty()
 const stamp=n=>new Date(n).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})
 const result=(id,a)=>a==='B'?0:questions.get(id).answer===a?1:-1
 const word=a=>({C:'Certo',E:'Errado',B:'Em branco'})[a]
 function register(x,id,a,confidence){
  const k=questions.get(id).topic,score=result(id,a),now=Date.now(),prev=x.cards[k]
  const item=x.items[id]??={hits:0,errors:0,blank:0}
  item[score===0?'blank':score>0?'hits':'errors']++
  item.last=a
  // Uma falha antecipa o reforço. Acertar de novo antes do prazo não infla a estabilidade.
  if(!prev||prev.leitura||prev.due<=now||score<=0)x.cards[k]=memoriaANPD.schedule(prev?.leitura?null:prev,score===1?2:0,now,score<0?confidence:0)
 }
 const pending=()=>Object.entries(state().items).filter(([id,q])=>result(id,q.last)!==1)
  .sort((a,b)=>b[1].errors-a[1].errors).map(([id])=>id)
 function put(root,tag,text='',cls=''){
  const el=document.createElement(tag)
  el.className=cls;el.textContent=text;root.append(el);return el
 }
 const actions=root=>put(root,'div','','actions')
 function button(root,label,fn,primary=false){
  const b=put(root,'button',label,primary?'primary':'')
  b.type='button'
  b.onclick=()=>{if(b.isConnected)fn()}
  return b
 }
 function screen(title,p=0){
  const root=interfaceCurso.screen('cursoPT',name,p,title,go)
  root.dataset.subject=subject
  if(p===3&&title==='Resultado do simulado')button(root,'Voltar ao início',()=>window.sairPT())
  return root
 }
 function go(p){
  if(!valid(d[fieldName])||p===0)return open()
  if(p===5)return review()
  const v=screen(names[p],p)
  if(p===8){
   const x=agenda(d)
   return interfaceCurso.strategy(v,aulas.length-x.studied,x.due.length,x.running,i=>x.running&&i===3?exam():go(i))
  }
  if(p===4){
   const a=put(v,'article')
   put(a,'h2',subject===8?'Proteção de dados e plataformas':subject===7?'Regulação responsiva e proteção de dados':subject===6?'Controle de constitucionalidade e proteção de dados':subject===4?'Reescrita oficial':'Decisão fundamentada')
   put(a,'p',subject===8?'Uma rede social coleta localização de crianças para publicidade direcionada e sofre vazamento. Analise bases legais, melhor interesse, deveres de segurança e a atuação da ANPD.':subject===7?'Uma plataforma reincide em vazamentos e oculta incidentes. Proponha a resposta regulatória da ANPD, fundamentando escalada, dosimetria e participação social.':subject===6?'Uma lei restringe o acesso a dados pessoais sem fundamentação. Analise a proteção constitucional de dados, a proporcionalidade e a via de controle cabível.':subject===4?'Reescreva como pedido oficial à chefia, com prazo e finalidade. “Manda logo os números porque a gente precisa fechar o relatório na sexta.” Justifique duas escolhas de linguagem.':'Uma servidora recebe um processo no qual atuou como perita. Indique o que deve fazer, fundamente sua resposta e diferencie impedimento de suspeição.')
   const input=put(a,'textarea')
   input.rows=12;input.value=state().draft||'';input.setAttribute('aria-label','Resposta discursiva')
   const status=put(a,'small');status.setAttribute('role','status')
   input.oninput=()=>{status.textContent=write(x=>{x.draft=input.value})?'Rascunho salvo':'Falha ao salvar. Copie o texto antes de sair.'}
   const check=put(a,'details')
   put(check,'summary','Roteiro de autocorreção')
   put(check,'p',subject===8?'Confira art. 14 da LGPD, ECA Digital, princípios do art. 6º, incidente do art. 48 e sanções do art. 52.':subject===7?'Confira falha de mercado, AIR, Lei 13.848, LINDB arts. 20 a 22 e proporcionalidade da sanção.':subject===6?'Confira o art. 5º, LXXIX, os limites da restrição e a distinção entre controle incidental e abstrato.':subject===4?'Confira se indicou destinatário, ação, prazo e finalidade. Explique como eliminou a ambiguidade e ajustou o registro.':'Compare sua resposta com os arts. 18 a 21 da Lei 9.784. Verifique a participação anterior, a comunicação e o dever de abstenção.')
   return
  }
  if(p===3){
   const a=put(v,'article')
   put(a,'h2','Treino por assunto')
   button(a,'Questões autorais',()=>practice([...questions.keys()]),true)
   tools(a)
  }
  if(p===6&&subject===4)button(v,'Provas oficiais',window.provasPT)
  const search=put(v,'input')
  search.type='search';search.placeholder='Buscar por assunto ou número';search.setAttribute('aria-label',search.placeholder)
  const list=put(v,'div','','ptTopics')
  const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  search.oninput=()=>{
   list.replaceChildren()
   for(const t of aulas){
    if(!norm(t.id.slice(2)+' '+t.titulo+' '+t.teoria).includes(norm(search.value.trim())))continue
    const a=put(list,'article')
    put(a,'small','Edital '+t.id.slice(2)+(studied(d,t.id)?' · Concluída':''))
    put(a,'h3',t.titulo)
    if(p===1)put(a,'p',state().cards[t.id]?'Revisão em '+stamp(state().cards[t.id].due):'Estude a aula e resolva as questões.')
    if(p===6){
     if(t.fonte){const link=put(a,'a','Consultar lei seca no Planalto ↗');link.href=t.fonte;link.target='_blank';link.rel='noopener'}
     put(a,'p',t.teoria)
    }
    if(p===7){a.classList.add('map94');mindMap(a,t,false)}
    button(a,'Estudar',()=>lesson(t.id),p!==3)
    button(a,'Treinar',()=>open('practice',t.id),p===3)
   }
   if(!list.children.length)put(list,'p','Nenhum resultado. Tente outro termo.')
  }
  search.oninput()
 }
 function tools(a){
  button(a,'Caderno de erros ('+pending().length+')',()=>open('errors'))
  if(!state().run)button(a,'Simulado',exam)
  else button(a,'Retomar simulado',exam)
  if(subject===4)button(a,'Provas oficiais',window.provasPT)
 }
 function explain(root,id,a){
  const q=questions.get(id),line=put(root,'p',(result(id,a)===1?'Acerto':a==='B'?'Em branco':'Erro')+' · Gabarito: '+word(q.answer)+'. '+q.why)
  line.setAttribute('role','status')
 }
 function mindMap(v,t,expanded){
  const map=put(v,'div','','tree94 ptMap')
  put(map,'b',t.titulo)
  const branches=put(map,'div')
  for(const [i,text] of [t.teoria,t.exemplo,t.dica].entries()){
   const branch=put(branches,'details')
   branch.open=expanded
   put(branch,'summary',['Conceito','Aplicação','Armadilha'][i])
   put(branch,'p',text)
  }
  const steps=put(v,'ul')
  for(const item of t.mapa)put(steps,'li',item)
 }
 function lesson(id){
  const t=topics.get(id),i=aulas.indexOf(t),v=put(screen(t.titulo,2),'article','','map94')
  put(v,'small','Aula '+(i+1)+' de '+aulas.length+' · Edital '+id.slice(2))
  if(t.fonte){
   const link=put(v,'a','Consultar lei seca no Planalto ↗')
   link.href=t.fonte;link.target='_blank';link.rel='noopener'
  }
  if(t.dispositivo){put(v,'h2',(t.lei?'Lei seca · ':'Leitura inicial · ')+t.dispositivo);if(t.leituras){put(v,'p','Leia os dispositivos integrais no Planalto antes da explicação.');const list=put(v,'ul','','cfLeituras');for(const l of t.leituras){const item=put(list,'li');const link=put(item,'a',l.titulo+' ↗');link.href=l.url;link.target='_blank';link.rel='noopener'}}put(v,'p',t.lei?'Excerto · '+t.lei:'Tema doutrinário ou introdutório. Consulte os dispositivos relacionados.');const source=put(v,'a','Texto constitucional completo ↗');source.href=t.fonte;source.target='_blank';source.rel='noopener';if(t.id==='cf4.4'){const adpf=put(v,'a','Lei da ADPF ↗');adpf.href='https://www.planalto.gov.br/ccivil_03/leis/l9882.htm';adpf.target='_blank';adpf.rel='noopener'}}
  mindMap(v,t,true)
  const a=actions(v),done=studied(d,id)
  button(a,'Resolver questões',()=>open('practice',id),true)
  button(a,done?'Marcar como pendente':'Concluir aula',()=>{
   if(write(x=>{
    const k=field(id)
    d[k]={...d[k],[id]:!done}
    if(!done&&!x.cards[id])x.cards[id]={...memoriaANPD.schedule(null,0),leitura:true}
   }))lesson(id)
  })
  put(v,'small',state().cards[id]?'Revisão em '+stamp(state().cards[id].due):'Concluir agenda a primeira recuperação em 10 minutos. A leitura não dá pontos.')
  const links=actions(v)
  if(i)button(links,'Anterior',()=>lesson(aulas[i-1].id))
  if(aulas[i+1])button(links,'Próxima aula',()=>lesson(aulas[i+1].id))
 }
 function review(id){
  const {due,cards}=agenda(d),row=due.find(c=>c.id===id)||due[0],v=screen('Revisão de memória',5)
  if(!row){
   const next=cards.sort((a,b)=>a.due-b.due)[0]
   put(v,'p',next?'Tudo em dia. Próxima revisão em '+stamp(next.due)+'.':'Conclua uma aula ou responda a uma questão para iniciar sua agenda.')
   for(const c of cards){
    const a=put(v,'article')
    put(a,'h3',topics.get(c.id).titulo)
    put(a,'p','Revisão em '+stamp(c.due))
    button(a,'Rever aula',()=>lesson(c.id))
   }
   return
  }
  const t=topics.get(row.id)
  put(v,'small',due.length+' pendente(s) · '+stamp(row.due))
  put(v,'h3',t.titulo)
  put(v,'p','Sem consultar a aula, explique o ponto central, dê um exemplo e indique um erro a evitar.')
  button(v,'Conferir explicação',()=>{
   v.lastElementChild.remove()
   put(v,'p',t.teoria);put(v,'p',t.exemplo);put(v,'aside',t.dica)
   put(v,'p','Como foi sua lembrança? A autoavaliação estima retenção e pode ser imprecisa. Não muda sua nota.')
   const a=actions(v)
   ;['Não lembrei','Com dificuldade','Lembrei bem','Muito fácil'].forEach((label,g)=>button(a,label,()=>{
    if(write(x=>{x.cards[t.id]=memoriaANPD.schedule(x.cards[t.id].leitura?null:x.cards[t.id],g)})){
     const next=screen('Revisão registrada',5)
     put(next,'p',t.titulo+' · Próxima revisão em '+stamp(state().cards[t.id].due))
     if(agenda(d).due.length)button(next,'Continuar revisão',()=>review(),true)
     button(next,'Rever aula',()=>lesson(t.id))
    }
   }))
  },true)
 }
 function practice(ids,j=0,errors=false){
  const v=put(screen(errors?'Caderno de erros':'Questões comentadas',3),'article')
  if(!ids.length){put(v,'p','Nenhum erro ou item em branco para refazer.');return}
  const id=ids[j],q=questions.get(id)
  put(v,'small','Autoral · '+(j+1)+' de '+ids.length+' · '+topics.get(q.topic).titulo)
  put(v,'p',q.text)
  const controls=put(v,'div'),label=put(controls,'label','Confiança ')
  const level=put(label,'select')
  ;['Não informar','Baixa','Média','Alta'].forEach((l,n)=>{put(level,'option',l).value=n})
  const a=actions(controls)
  for(const answer of ['C','E','B'])button(a,word(answer),()=>{
   if(!write(x=>register(x,id,answer,Number(level.value))))return
   controls.remove()
   put(v,'p','Sua resposta · '+word(answer))
   explain(v,id,answer)
   const links=actions(v)
   if(j+1<ids.length)button(links,'Próxima questão',()=>practice(ids,j+1,errors),true)
   else button(links,'Ver desempenho',stats,true)
   button(links,'Rever aula',()=>lesson(q.topic))
  })
 }
 function summary(rows){
  let hits=0,errors=0,blank=0
  for(const q of rows){hits+=q.hits;errors+=q.errors;blank+=q.blank}
  return hits+' acerto(s) · '+errors+' erro(s) · '+blank+' em branco · Saldo '+(hits-errors)
 }
 function stats(){
  const v=screen('Desempenho em '+name,1),x=state()
  put(v,'p',summary(Object.values(x.items)))
  put(v,'small','Todas as tentativas autorais, incluindo repetições e simulados entregues. Autoavaliações ficam fora do saldo.')
  if(x.last)button(v,'Último simulado',report)
  for(const t of aulas){
   const items=t.questoes.map((_,i)=>x.items[t.id+'/'+i]).filter(Boolean)
   const a=put(v,'article')
   put(a,'h3',t.titulo)
   put(a,'p',items.length?summary(items):'Sem tentativas')
   if(x.cards[t.id])put(a,'small','Revisão · '+stamp(x.cards[t.id].due))
   button(a,'Estudar',()=>lesson(t.id))
  }
 }
 function report(){
  const v=screen('Resultado do simulado',3),{ids,answers}=state().last
  const points=ids.map((id,i)=>result(id,answers[i]))
  put(v,'p',summary(points.map(n=>({hits:+(n===1),errors:+(n===-1),blank:+(n===0)}))))
  for(const [i,id] of ids.entries()){
   const a=put(v,'details')
   put(a,'summary',(i+1)+' · '+topics.get(questions.get(id).topic).titulo+' · '+(points[i]===1?'Acerto':points[i]===0?'Em branco':'Erro'))
   put(a,'p',questions.get(id).text);put(a,'p','Sua resposta · '+word(answers[i]));explain(a,id,answers[i])
  }
  button(v,'Caderno de erros',()=>open('errors'))
 }
 function exam(){
  const v=screen('Simulado de '+name,3),x=state(),run=x.run
  if(!run){
   put(v,'p',aulas.length+' itens autorais, um por tópico. Cada acerto vale 1, erro desconta 1 e branco vale 0. ' + aulas[0].questoes.length + ' séries em rodízio, com itens do treino.')
   put(v,'p','Cada escolha é definitiva e fica salva. A última entrega a prova e libera o gabarito comentado.')
   button(v,'Iniciar simulado',()=>{
    if(write(p=>{p.run={ids:examIds(p.runs),answers:[]}}))exam()
   },true)
   if(x.last)button(v,'Último resultado',report)
   return
  }
  const i=run.answers.length,id=run.ids[i]
  put(v,'small','Item autoral '+(i+1)+' de '+run.ids.length)
  put(v,'p',questions.get(id).text)
  const finish=i+1===run.ids.length
  if(finish)put(v,'p','Ao responder, você entrega o simulado.')
  const a=actions(v)
  for(const answer of ['C','E','B'])button(a,word(answer),()=>{
   if(!write(p=>{
    const r=p.run
    if(!r||r.answers.length!==i||r.ids[i]!==id)return false
    r.answers.push(answer)
    if(finish){
     r.ids.forEach((qid,k)=>register(p,qid,r.answers[k],0))
     r.at105=Date.now();p.last=r;p.runs++;delete p.run
    }
   }))return
   if(finish)report();else exam()
  })
  button(v,'Pausar e voltar',()=>open())
 }
 function open(kind='home',id){
  if(key!=='anpd-1')return
  if(!valid(d[fieldName])){
   put(screen(heading),'p','Progresso de '+name+' inválido. Preserve uma cópia e restaure um backup válido.').setAttribute('role','alert')
   return
  }
  const x=agenda(d)
  if(kind==='exam'||kind==='practice'&&!id&&x.running)return exam()
  if(kind==='lesson')return lesson(topics.has(id)?id:x.next||aulas[0].id)
  if(kind==='review')return review(id)
  if(kind==='errors')return practice(pending(),0,true)
  if(kind==='stats')return stats()
  if(kind==='practice')return practice([...questions.keys()].filter(q=>!topics.has(id)||questions.get(q).topic===id))
  const v=screen('',0),next=topics.get(x.next)
  const a=interfaceCurso.dashboard(v,{
   area:name,next:next?.titulo,description:aulas.length+' aulas e '+questions.size+' questões autorais',
   count:x.studied,total:aulas.length,study:()=>next?lesson(next.id):go(2),
   train:()=>x.running?exam():go(3),training:x.running?'Retomar simulado':'Questões',
   metrics:x.cards.length+' tópicos agendados · '+x.due.length+' revisões pendentes'
  })
  button(a,'Revisão',()=>go(5))
  button(a,'Biblioteca',()=>go(6))
  button(a,'Desempenho',stats)
  const b=put(v,'article')
  put(b,'h2','Prática')
  button(b,'Questões autorais',()=>practice([...questions.keys()]))
  button(b,'Caderno de erros ('+pending().length+')',()=>open('errors'))
  if(!x.running)button(b,'Simulado',exam)
  if(subject===4)button(b,'Provas oficiais',window.provasPT)
  if(typeof oficiais106!=='undefined'&&oficiais106.counts()[oficiais106.norm(name)])button(b,'Itens oficiais Cebraspe comentados ('+oficiais106.counts()[oficiais106.norm(name)]+')',()=>oficiais106.open(name,()=>open()))
  button(v,'Voltar ao início',()=>window.sairPT())
 }
 return {open,agenda,valid,officialScreen:()=>screen('CNMP 2023 · Cebraspe',3),
  // 10.5 · Último simulado do curso para Mentor/Analista (sem confiança: o
  // simulado do curso não a coleta; pares levam confiança 0 = não informada).
  lastResult(data){const x=data?.[fieldName];if(!valid(x)||!x?.last)return null
   return {at:x.last.at105||null,pairs:x.last.ids.map((id,i)=>[result(id,x.last.answers[i]),0])}}}

}
const cursoPT=criarCurso(aulasPT,'pt96',4,'Português','Língua Portuguesa')
const cursoET=criarCurso(aulasET,'et97',5,'Ética Pública','Ética Pública e Responsabilidade Profissional')
