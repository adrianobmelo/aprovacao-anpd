// Simulados por disciplina. O coordenador é o único responsável por lançar tentativas.
const simuladoANPD=(()=>{
 const modes={10:'Rápido',20:'Estratégico',30:'Adaptativo',50:'Por disciplina'}
 const groups=['Assuntos frágeis','Erros recorrentes','Revisão vencida','Manutenção','Complemento']
 const article=i=>memoriaANPD.cardId(i)
 const eligible=i=>Number.isInteger(i)&&i>=0&&bank[i]&&['C','E'].includes(bank[i][0])&&!!recordOf(article(i))
 const topic=i=>recordOf(article(i)).row[1]
 const pool=()=>especialistaCE.pool().filter(eligible)
 const score=(i,a)=>a==null||a===2?0:'CE'[a]===bank[i][0]?1:-1
 function valid(x){
  const check=r=>r&&Array.isArray(r.ids)&&Object.hasOwn(modes,r.ids.length)&&new Set(r.ids).size===r.ids.length&&r.ids.every(eligible)&&
   Number.isSafeInteger(r.start81)&&r.start81>0&&r.start81<8640000000000000&&r.end81===r.start81+r.ids.length*90000&&
   Array.isArray(r.sheet81)&&r.sheet81.length===r.ids.length&&r.sheet81.every(t=>Array.isArray(t)&&t.length===4&&[null,0,1,2].includes(t[0])&&[0,1,2,3].includes(t[1])&&typeof t[2]==='boolean'&&[0,1,2,3,4].includes(t[3]))
  return (!x.run||x.run.sheet81===undefined||check(x.run)&&Number.isInteger(x.run.j)&&x.run.j>=0&&x.run.j<x.run.ids.length&&!x.run.trap80&&!x.run.a)&&
   (x.reports81===undefined||Array.isArray(x.reports81)&&x.reports81.length<=20&&x.reports81.every(r=>check(r)&&Number.isSafeInteger(r.closed81)&&r.closed81>=r.start81&&r.closed81<=r.end81&&
    (r.result105===undefined||r.result105&&Array.isArray(r.result105.pairs)&&r.result105.pairs.length===r.ids.length&&r.result105.pairs.every(t=>Array.isArray(t)&&[1,0,-1].includes(t[0])&&[0,1,2,3].includes(t[1])))))
 }
 function select(n){
  const available=pool(),ids=coordenadorANPD.select(available,bank.length,d.history.length%available.length)
  const stats=new Map(),errors=new Map(),missed=new Set(d.errors)
  function log(i,v){
   if(!eligible(i))return
   const a=article(i),s=stats.get(a)||[0,0]
   s[0]+=v;s[1]++;stats.set(a,s)
   if(v<0)errors.set(i,(errors.get(i)||0)+1)
  }
  if(key==='anpd-1')for(const [i,v] of d.attempts6||[])log(i,v)
  else for(const r of d.reports81||[])r.ids.forEach((id,j)=>log(id,score(id,r.sheet81[j][0])))
  const risk=new Map(memoriaANPD.entries(memoriaANPD.current(),d).map(c=>[c.id,c.risk]))
  const rate=i=>{const s=stats.get(article(i));return s?s[0]/s[1]:missed.has(i)?-1:null}
  const selected=new Map()
  const take=(g,count,filter,rank)=>{
   for(const id of ids.filter(filter).sort((a,b)=>rank(b)-rank(a))){
    if(count<=0||selected.size>=n)break
    if(!selected.has(id)){selected.set(id,g);count--}
   }
  }
  take(1,Math.round(n*.25),i=>errors.get(i)>=2,i=>errors.get(i))
  take(2,Math.round(n*.20),i=>risk.has(article(i)),i=>risk.get(article(i)))
  take(0,Math.round(n*.40),i=>rate(i)!==null&&rate(i)<.7,i=>-rate(i))
  take(3,n-selected.size>0?Math.min(n-selected.size,Math.round(n*.15)):0,i=>rate(i)>=.7&&stats.get(article(i))[1]>=2,rate)
  take(4,n,()=>true,()=>0)
  return [...selected].sort((a,b)=>ids.indexOf(a[0])-ids.indexOf(b[0]))
 }
 const button=(label,code,on=false)=>btn(label,'simuladoANPD.'+code,on?'primary':'')
 function panel(){
  const free=coordenadorANPD.select(pool(),bank.length).length
  return '<section class="memoryPanel sim81"><h2>Simulados adaptativos</h2><p>'+free+' itens autorais disponíveis hoje nesta disciplina. Correção no final. Cada acerto vale +1, erro −1 e branco 0.</p>'+
   Object.entries(modes).map(([n,title])=>'<button '+(free<n?'disabled':'')+' onclick="simuladoANPD.start('+n+')">'+title+' · '+n+' itens · '+n*1.5+' min</button>').join('')+
   '<details><summary>Como são escolhidos os itens?</summary><p>Metas aproximadas de 40% em assuntos frágeis, 25% em erros recorrentes, 20% em revisões vencidas e 15% em manutenção. Sem histórico suficiente, outros itens completam o bloco. A análise usa tentativas da LGPD ou os últimos 20 simulados da disciplina, o caderno e a agenda.</p><p>O tempo continua correndo fora do app. Volte a Questões para retomar. A prova integral ainda requer caderno externo.</p></details>'+
   (d.reports81?.length?'<details><summary>Resultados dos simulados</summary>'+d.reports81.map((r,i)=>button(new Date(r.start81).toLocaleDateString('pt-BR')+' · '+r.ids.length+' itens · saldo '+summary(r).net,'report('+i+')')).reverse().join('')+'</details>':'')+'</section>'
 }
 function start(n){
  if(d.run)return quiz()
  if(!Object.hasOwn(modes,n))return
  const chosen=select(n)
  if(chosen.length!==n)return page(3)
  const now=Date.now()
  d.run={ids:chosen.map(x=>x[0]),sheet81:chosen.map(x=>[null,0,false,x[1]]),j:0,total:0,start81:now,end81:now+n*90000}
  if(!save()){delete d.run;return}
  render()
 }
 function clock(){
  const el=$('#clock81'),r=d.run
  if(!el||!r?.sheet81)return
  const left=Math.ceil((r.end81-Date.now())/1000)
  if(left<=0)return finish()
  el.textContent=Math.floor(left/60)+' min '+String(left%60).padStart(2,'0')+' s'
 }
 function edit(field,value){
  const r=d.run
  if(!r?.sheet81)return
  if(Date.now()>=r.end81)return finish()
  if(![0,1,2,3].includes(field)||field===0&&![0,1,2].includes(value)||field===1&&![0,1,2,3].includes(value)||field===2&&typeof value!=='boolean'||field===3&&(!Number.isInteger(value)||value<0||value>=r.ids.length))return
  if(coordenadorANPD.persist(()=>{
   if(field===3)r.j=value
   else r.sheet81[r.j][field]=value
  }))render()
 }
 function render(){
  globalThis.__keepScroll=typeof document!=='undefined'&&!!document.querySelector('.sim81')&&Date.now()<d.run.end81
  const r=d.run
  if(!r?.sheet81)return
  if(Date.now()>=r.end81)return finish()
  const i=r.ids[r.j],[a,c,flag]=r.sheet81[r.j],row=recordOf(article(i)).row
  const context=key==='anpd-1'&&i<30?'':'<p>'+safe(row[5])+'</p>'
  show(3,'<section class="read sim81">'+tag(modes[r.ids.length]+' · '+(r.j+1)+' de '+r.ids.length)+'<h2 id="clock81"></h2>'+context+'<h1>'+safe(bank[i][1])+'</h1>'+
   act(...['Certo','Errado','Em branco'].map((t,k)=>button((a===k?'✓ ':'')+t,'edit(0,'+k+')',a===k)))+
   '<p>Confiança opcional</p>'+act(...['Sem informar','Baixa','Média','Alta'].map((t,k)=>button((c===k?'✓ ':'')+t,'edit(1,'+k+')',c===k)))+
   button(flag?'Remover marcação':'Marcar para revisar','edit(2,'+!flag+')',flag)+
   (r.j?button('Anterior','edit(3,'+(r.j-1)+')'):'')+(r.j+1<r.ids.length?button('Avançar','edit(3,'+(r.j+1)+')',true):'')+
   '<p>✓ Respondido · B Branco · ★ Revisar</p><div>'+r.sheet81.map(([v,,f],j)=>button((j+1)+(v===null?'':v===2?' B':' ✓')+(f?' ★':''),'edit(3,'+j+')',j===r.j)).join('')+'</div>'+
   button('Finalizar simulado','finish()')+btn('Sair e manter o relógio','page(0)')+'</section>')
  ;if(typeof document!=='undefined')document.querySelectorAll('.sim81 button').forEach(b=>{if(/Certo|Errado|Em branco|Sem informar|Baixa|Média|Alta|marcação/.test(b.textContent))b.setAttribute('aria-pressed',b.classList.contains('primary'))})
  clock()
 }
 function finish(){
  const r=d.run
  if(!r?.sheet81)return
  const pending=r.sheet81.filter(t=>t[0]===null).length,marked=r.sheet81.filter(t=>t[2]).length
  if(Date.now()<r.end81&&!confirm('Finalizar? '+pending+' sem resposta contarão como branco. '+marked+' marcadas para revisão.'))return
  const backup=JSON.stringify(d)
  r.closed81=Math.max(r.start81,Math.min(r.end81,Date.now()))
  // 10.5 · Resumo portátil para Mentor/Analista lerem de outra disciplina,
  // sem precisar do gabarito desta página. Relatórios antigos não têm o campo.
  r.result105={pairs:r.ids.map((id,j)=>[score(id,r.sheet81[j][0]),r.sheet81[j][1]])}
  delete d.run
  r.ids.forEach((id,j)=>coordenadorANPD.commit(id,score(id,r.sheet81[j][0]),r.sheet81[j][1]))
  d.reports81=[...(d.reports81||[]),r].slice(-20)
  if(!save()){
   for(const k of Object.keys(d))delete d[k]
   Object.assign(d,JSON.parse(backup))
   show(3,'<p>Não foi possível salvar. Libere espaço e volte a Questões.</p>')
   return
  }
  report(d.reports81.length-1)
 }
 const summary=r=>analistaANPD.score(r.ids.map((i,j)=>score(i,r.sheet81[j][0])))
 function report(index){
  const r=d.reports81[index],s=summary(r),topics=new Map(),counts=groups.map(()=>0)
  let high=0,low=0
  const answers=r.ids.map((id,j)=>{
   const [a,c,,g]=r.sheet81[j],v=score(id,a),name=topic(id)
   if(v<0&&c===3)high++
   if(v>0&&c===1)low++
   counts[g]++
   const list=topics.get(name)||[];list.push(v);topics.set(name,list)
   return '<details><summary>'+(j+1)+' · '+(v===1?'Acerto':v===0?'Branco':'Erro')+' · '+safe(name)+'</summary><p>'+safe(bank[id][1])+'</p><p>Sua resposta · '+(['C','E','Branco'][a]||'Sem resposta')+' · Gabarito '+bank[id][0]+'</p><p>'+safe(bank[id][2])+'</p>'+especialistaCE.feedback(id)+auditorANPD.notice(article(id),false)+'</details>'
  }).join('')
  show(3,'<section class="read sim81">'+tag('Resultado · '+modes[s.n])+'<h1>'+s.net+' de '+s.n+' pontos líquidos</h1><p>'+s.hits+' acertos · '+s.errors+' erros · '+s.blank+' em branco</p><p>Aproveitamento líquido '+s.rate+' · Precisão '+s.precision+' · Média '+Math.round((r.closed81-r.start81)/1000/s.n)+' s por item</p><p>'+high+' erros com alta confiança · '+low+' acertos com baixa confiança</p><h2>Saldo por assunto</h2>'+
   [...topics].sort((a,b)=>analistaANPD.score(a[1]).net-analistaANPD.score(b[1]).net).map(([name,list])=>'<p>'+safe(name)+' · '+analistaANPD.score(list).net+' de '+list.length+'</p>').join('')+
   '<h2>Composição</h2><p>'+groups.map((t,i)=>t+' · '+counts[i]).join(' / ')+'</p><h2>Correção por item</h2>'+answers+btn('Voltar às questões','page(3)')+'</section>')
 }
 setInterval(clock,1000)
 return {panel,start,render,edit,finish,report,valid,select,summary}
})()
