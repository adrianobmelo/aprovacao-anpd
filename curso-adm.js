// Estrutura única para os cursos internos. A navegação segue os nomes do aplicativo.
const interfaceCurso=(()=>{
 function node(root,tag,text='',cls=''){
  const el=document.createElement(tag)
  el.className=cls;el.textContent=text;root.append(el);return el
 }
 function action(root,label,fn,primary=false){
  const b=node(root,'button',label,primary?'primary':'')
  b.type='button';b.onclick=fn;return b
 }
 function screen(cls,area,p,title,go){
  silence()
  const main=document.querySelector('main'),nav=document.querySelector('nav')
  nav.replaceChildren()
  names.forEach((name,i)=>{
   const b=action(nav,name,()=>go(i))
   if(i===p){b.className='on';b.setAttribute('aria-current','page')}
  })
  main.replaceChildren()
  const view=node(main,'div','','courseShell '+cls)
  if(title){
   node(view,'div',area,'tag')
   focusHeading(node(view,'h1',title))
  }
  window.scrollTo(0,0)
  return view
 }
 function focusHeading(h){
  h.tabIndex=-1;h.focus({preventScroll:true})
 }
 function dashboard(v,{area,next,description,count,total,study,train,training,metrics}){
  const hero=node(v,'section','','hero')
  node(hero,'div',area,'tag')
  focusHeading(node(hero,'h1',next||'Ciclo de aulas concluído'))
  node(hero,'p',description)
  const progress=node(hero,'div',count+' de '+total+' aulas concluídas','progress')
  node(node(progress,'div','','line'),'i').style.width=count/total*100+'%'
  const actions=node(hero,'div','','actions')
  action(actions,next?'Continuar aula':'Ver aulas',study,true)
  action(actions,training||'Questões',train)
  const a=node(v,'article')
  node(a,'h2','Seu desempenho')
  node(a,'p',metrics)
  return a
 }
 function strategy(v,remaining,due,run,go){
  const card=node(v,'article')
  node(card,'h2','Próximo passo')
  node(card,'p',remaining+' aulas pendentes · '+due+' revisões para hoje')
  const steps=run?['Conclua o treino salvo antes de iniciar outro.','Retomar treino',3]:
   due?['Recupere a resposta de memória antes de conferir a explicação.','Revisar agora',5]:
   remaining?['Estude a próxima aula e resolva os itens do tópico.','Ver aulas',2]:
   ['Teste sua retenção com um novo bloco de questões.','Treinar',3]
  action(card,steps[1],()=>go(steps[2]),true)
  node(card,'p',steps[0])
  action(card,'Consultar plano',()=>go(1))
 }
 return {screen,dashboard,strategy}
})()
// O curso usa as mesmas marcações e a mesma agenda do edital.
const cursoAdm=(()=>{
 const route='#direito-administrativo'
 let units=[],titles={},lastTitle
 const info=r=>administrativo95.catalog.get(r.id)
 const memory=r=>administrativo95.card(d,r.id)
 const field=r=>r.id===r.parent?'coverage83':'parts84'
 const done=r=>d[field(r)]?.[r.id]===true
 const label=r=>(r.id.startsWith('ab')?'Básico':'Específico')+' · '+r.id.slice(2)
 const due=()=>units.filter(r=>memory(r)?.due<=Date.now()).sort((a,b)=>memory(a).due-memory(b).due)
 const validSession=run=>administrativo95.validRun(run)&&run.ids.every(id=>units.some(r=>r.id===id))
 function put(parent,tag,text='',cls=''){
  const n=document.createElement(tag)
  n.className=cls;n.textContent=text;parent.append(n);return n
 }
 function button(parent,label,fn,cls=''){
  const b=put(parent,'button',label,cls)
  b.type='button';b.onclick=fn;return b
 }
 function screen(p,title){
  return interfaceCurso.screen('curso952','Direito Administrativo',p,title,open)
 }
 function panel(r,run=null,full=false){
  return administrativo95.build(r,d,0,()=>{},run,full)
 }
 function list(view,rows,fn){
  const input=put(view,'input')
  input.type='search';input.placeholder='Buscar por assunto, número ou norma'
  input.setAttribute('aria-label',input.placeholder)
  const out=put(view,'div')
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  input.oninput=()=>{
   out.replaceChildren()
   for(const r of rows){
    if(!norm([r.name,r.id,label(r),titles[r.parent],info(r).ref,info(r).theory].join(' ')).includes(norm(input.value.trim())))continue
    const a=put(out,'article')
    put(a,'small',label(r)+(done(r)?' · Concluída':''))
    put(a,'h3',r.name)
    fn(a,r)
   }
   if(!out.children.length)put(out,'p','Nenhum resultado. Tente outro termo.')
  }
  input.oninput()
 }
 function lesson(r){
  const v=screen(2,r.name)
  put(v,'p',label(r)+' · '+titles[r.parent])
  const a=panel(r,null,true)
  a.open=true
  for(const branch of a.querySelectorAll('.tree94 details'))branch.open=true
  v.append(a)
  const note=put(v,'textarea')
  note.placeholder='Minhas anotações sobre esta aula'
  note.setAttribute('aria-label',note.placeholder)
  note.value=d.notesAdm952?.[r.id]||''
  const status=put(v,'small')
  status.setAttribute('role','status')
  note.oninput=()=>{
   d.notesAdm952={...d.notesAdm952,[r.id]:note.value}
   status.textContent=save()?'Anotação salva':'Não foi possível salvar. O texto permanece aqui; exporte o progresso antes de sair.'
  }
  const actions=put(v,'div','','actions')
  const i=units.indexOf(r)
  if(i)button(actions,'Anterior',()=>lesson(units[i-1]))
  button(actions,done(r)?'Marcar como pendente':'Concluir aula',()=>{
   const k=field(r)
   if(!coordenadorANPD.persist(()=>{d[k]={...d[k],[r.id]:!done(r)}}))return
   if(done(r)&&units[i+1])lesson(units[i+1])
   else open(2)
  },'primary')
  if(units[i+1])button(actions,'Próxima',()=>lesson(units[i+1]))
  button(actions,'Todas as aulas',()=>open(2))
 }
 function start(rows){
  if(!rows.length)return
  if(d.runAdm952&&!validSession(d.runAdm952)&&!confirm('O treino salvo é inválido. Substituir apenas esta sequência por um novo treino? As revisões registradas serão mantidas.'))return
  if(coordenadorANPD.persist(()=>{d.runAdm952={ids:rows.map(r=>r.id),j:0,hits:0}}))quiz()
 }
 function quiz(){
  const run=d.runAdm952
  if(!validSession(run))return open(3)
  const r=units.find(x=>x.id===run.ids[run.j])
  if(!r)return open(3)
  const v=screen(3,'Questão '+(run.j+1)+' de '+run.ids.length)
  put(v,'p',label(r)+' · '+r.name)
  const a=panel(r,run)
  a.open=true
  const hints=[...a.querySelectorAll('summary, small, a, .tree94')]
  for(const n of hints)n.hidden=true
  const controls=[...a.querySelectorAll('button')]
  const actions=put(v,'div','','actions')
  v.insertBefore(a,actions)
  function reveal(){
   for(const n of hints)n.hidden=false
   controls.forEach(b=>b.disabled=true)
   const last=run.j+1===run.ids.length
   button(actions,last?'Ver resultado':'Próxima questão',()=>{
    if(d.runAdm952!==run||!run.answer)return
    if(last){
     if(!coordenadorANPD.persist(()=>{delete d.runAdm952}))return
     const end=screen(3,'Resultado do treino')
     put(end,'h2',run.hits+' de '+run.ids.length+' acertos')
     button(end,'Novas questões',()=>open(3),'primary')
     button(end,'Revisão',()=>open(5))
    }else if(coordenadorANPD.persist(()=>{run.j++;delete run.answer}))quiz()
   },'primary')
  }
  if(run.answer){
   a.querySelector('[role=status]').textContent=run.answer
   reveal()
  }else controls.forEach(b=>{
   const answer=b.onclick
   b.onclick=()=>{
    if(run.answer||d.runAdm952!==run)return
    if(answer())reveal()
   }
  })
  button(actions,'Pausar',()=>open(0))
  button(actions,'Encerrar treino',()=>{
   if(!confirm('Encerrar esta sequência? As revisões já registradas serão mantidas.'))return
   if(coordenadorANPD.persist(()=>{delete d.runAdm952}))open(3)
  })
 }
 function open(p=0){
  const pending=units.filter(r=>!done(r)),next=pending[0]||units[0]
  const seen=units.filter(memory),review=due()
  const rawRun=d.runAdm952,run=validSession(rawRun)?rawRun:null
  if(p===3&&run)return quiz()
  const v=screen(p,p?names[p]:'')
  if(p===8)return interfaceCurso.strategy(v,pending.length,review.length,run,open)
  if(rawRun&&!run){
   const warning=put(v,'p','Treino salvo inválido. As revisões e anotações permanecem disponíveis. Escolha um novo treino para substituir apenas a sequência inválida.')
   warning.setAttribute('role','status')
  }
  if(p===0){
   const a=interfaceCurso.dashboard(v,{
    area:'Direito Administrativo',next:pending.length?next.name:null,description:'23 aulas básicas e 41 específicas',
    count:units.length-pending.length,total:units.length,study:()=>pending.length?lesson(next):open(2),
    train:()=>open(3),training:run?'Retomar treino':'Questões',
    metrics:seen.length+' unidades praticadas · '+review.length+' revisões pendentes'
   })
   button(a,'Revisão',()=>open(5))
   button(a,'Biblioteca',()=>open(6))
   if(typeof oficiais106!=='undefined')button(a,'Itens oficiais Cebraspe comentados',()=>oficiais106.open('Direito Administrativo',()=>open(0)))
   button(a,'Edital detalhado',()=>exit(true))
  }
  if(p===1||p===3){
   if(p===3){
    put(v,'p','196 itens autorais de certo ou errado: três por aula, cinco em fiscalização e dosimetria da ANPD. O treino usa um item por unidade; os demais ficam na aula, comentados. Na agenda, repetições antes do prazo são prática livre.')
    const papers=put(v,'details')
    put(papers,'summary','Itens oficiais do CNMP · caderno e gabarito')
    for(const row of banco86.list(0).filter(row=>row[0].startsWith('CNMP')&&[104,106,107,119,120].includes(Number(row[1])))){
     const a=put(papers,'article')
     put(a,'h3',row[0]+' · '+row[1])
     put(a,'p',row[3])
     const answer=put(a,'details')
     put(answer,'summary','Conferir comentário')
     put(answer,'p',row[2]+' · '+row[4])
     for(const [parent,name,url] of [[a,'Abrir caderno',row[5]],[answer,'Gabarito definitivo',row[6]]]){
      const link=put(parent,'a',name)
      link.href=url;link.target='_blank';link.rel='noopener'
     }
    }
    button(v,'Treino misto · 10',()=>{
     const rows=units.slice()
     for(let i=rows.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[rows[i],rows[j]]=[rows[j],rows[i]]
     }
     start(rows.slice(0,10))
    },'primary')
    for(const [prefix,name] of [['ab','Básico · 23'],['ae','Específico · 41']])button(v,name,()=>start(units.filter(r=>r.id.startsWith(prefix))))
   }
   for(const [id,title] of Object.entries(titles)){
    const rows=units.filter(r=>r.parent===id)
    const a=put(v,'article')
    put(a,'small',label(rows[0]).split(' · ')[0]+' · '+rows.filter(done).length+'/'+rows.length+' concluídas')
    put(a,'h3',title)
    if(p===1)button(a,'Estudar',()=>lesson(rows.find(r=>!done(r))||rows[0]))
    button(a,run?'Retomar treino':'Treinar',()=>run?quiz():start(rows),'primary')
   }
  }
  if(p===2)list(v,units,(a,r)=>{
   button(a,'Estudar',()=>lesson(r),'primary')
   button(a,run?'Retomar treino':'Treinar',()=>run?quiz():start([r]))
  })
  if(p===4){
   const a=put(v,'article')
   put(a,'h2','Caso prático · decisão administrativa')
   put(a,'p','Uma agência retira vantagem individual já paga sem ouvir o interessado. Discuta a autotutela, os limites temporais e as garantias processuais. Fundamente sua conclusão.')
   const t=put(a,'textarea')
   t.rows=14;t.setAttribute('aria-label','Resposta discursiva');t.value=d.textAdm952||''
   const status=put(a,'small')
   status.setAttribute('role','status')
   t.oninput=()=>{d.textAdm952=t.value;status.textContent=save()?'Rascunho salvo · '+t.value.length+' caracteres':'Não foi possível salvar. O texto permanece aqui; exporte o progresso antes de sair.'}
   const guide=put(a,'details')
   put(guide,'summary','Roteiro de autocorreção')
   for(const id of ['ab2.2','ab2.3','ae4.4'])put(guide,'p',administrativo95.catalog.get(id).theory)
  }
  if(p===5){
   const errors=seen.filter(r=>memory(r).grade===0)
   put(v,'p',review.length+' para hoje · '+errors.length+' erros na última revisão')
   if(run)button(v,'Retomar treino',quiz,'primary')
   else{
    if(review.length)button(v,'Revisar agora',()=>start(review),'primary')
    if(errors.length)button(v,'Refazer erros',()=>start(errors))
   }
   if(!seen.length)button(v,'Começar pelas questões',()=>open(3))
   else list(v,seen.sort((a,b)=>memory(a).due-memory(b).due),(a,r)=>{
    const c=memory(r)
    put(a,'p',c.hits+'/'+c.total+' acertos · '+new Date(c.due).toLocaleString('pt-BR'))
    button(a,'Rever aula',()=>lesson(r))
   })
  }
  if(p===6)list(v,units,(a,r)=>{
   const box=panel(r)
   a.append(...box.querySelectorAll('a'))
   put(a,'p',info(r).theory)
   if(d.notesAdm952?.[r.id])put(a,'p',d.notesAdm952[r.id])
   button(a,'Estudar',()=>lesson(r))
  })
  if(p===7)for(const [id,title] of Object.entries(titles)){
   const a=put(v,'article')
   put(a,'small',id.startsWith('ab')?'Básico':'Específico')
   put(a,'h3',title)
   a.append(aprofundar94.build(id))
  }
 }
 function exit(edital=false){
  window.history.replaceState(null,'',location.pathname+location.search)
  restore()
  if(edital)requestAnimationFrame(()=>{
   const root=document.querySelector('#mapa84')
   root.open=true
   const input=root.querySelector('input')
   input.value='Direito Administrativo'
   input.dispatchEvent(new Event('input'))
   root.querySelector('.agenda95').scrollIntoView()
  })
 }
 function restore(){
  document.title=lastTitle
  const [first,,,last]=document.querySelectorAll('.subjects button')
  first.classList.add('primary');first.setAttribute('aria-current','page')
  first.onclick=()=>page(0)
  last.classList.remove('primary');last.removeAttribute('aria-current')
  page(0)
 }
 function enter(){
  if(key!=='anpd-1'){location.assign('./'+route);return}
  if(location.hash!==route)window.history.pushState(null,'',route)
  lastTitle??=document.title
  document.title='Direito Administrativo · Aprovação ANPD'
  const [first,,,last]=document.querySelectorAll('.subjects button')
  first.classList.remove('primary');first.removeAttribute('aria-current')
  first.onclick=()=>exit()
  last.classList.add('primary');last.setAttribute('aria-current','page')
  open()
 }
 function init(groups){
  for(const group of groups.filter(g=>['ab','ae'].includes(g.code)))for(const t of group.items){
   titles[t.id]=t.text
   const parts=mapa84.parts[t.id]
   if(parts)parts.forEach((name,i)=>units.push({parent:t.id,id:t.id+'.'+(i+1),name}))
   else units.push({parent:t.id,id:t.id,name:t.text})
  }
  function routeChange(){
   if(location.hash===route)enter()
   else if(document.querySelector('.curso952'))restore()
  }
  window.addEventListener('hashchange',routeChange)
  routeChange()
 }
 function agenda(data,now){
  const cards=[],remaining=[]
  for(const unit of units){
   if(data[field(unit)]?.[unit.id]!==true)remaining.push(unit)
   const c=administrativo95.card(data,unit.id)
   if(c)cards.push(memoriaANPD.assess(3,unit.id,c,now))
  }
  return {s:3,cards,due:cards.filter(c=>c.due<=now).sort(memoriaANPD.sort),
   running:validSession(data.runAdm952),next:remaining[0]?.id,studied:units.length-remaining.length}
 }
 function guide(task){
  enter()
  const x=agenda(d,Date.now())
  if(task.kind==='lesson'){
   const unit=units.find(r=>r.id===task.next)
   if(unit)lesson(unit)
  }else if(x.running)quiz()
  else if(task.kind==='review')start(x.due.slice(0,task.minutes).map(c=>units.find(r=>r.id===c.id)))
  else open(3)
 }
 return {init,enter,exit,agenda,guide}
})()
