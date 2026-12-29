// Analista de Desempenho • apenas leitura. O histórico é a fonte dos totais.
const analistaANPD=(()=>{
 const pct=(a,b)=>b?(100*a/b).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%':'—'
 const sign=n=>n>0?'+'+n:String(n)
 // 10.5 · Mínimos objetivos do edital (básicos/específicos/total) e meta de
 // treino de 60% de líquido. A meta é didática, não é nota de corte oficial.
 const minimums={basic:10,specific:21,total:36}
 const targetNet=n=>Math.ceil(n*.6)
 const floorNet=n=>Math.ceil(n*.3)
 function exam(basic,specific){
  const b=score(basic),e=score(specific),t=score([...basic,...specific])
  const part=(r,min)=>({net:r.net,n:r.n,blank:r.blank,minimum:min,toMinimum:Math.max(0,min-r.net),target:targetNet(r.n),toTarget:Math.max(0,targetNet(r.n)-r.net)})
  return {basic:part(b,minimums.basic),specific:part(e,minimums.specific),total:part(t,minimums.total),
   passed:b.net>=minimums.basic&&e.net>=minimums.specific&&t.net>=minimums.total}
 }
 // Relatório de simulado por disciplina: pares [valor, confiança 0-3].
 function sims(entries){
  return (entries||[]).map(x=>{
   const pairs=(x.pairs||[]).filter(t=>Array.isArray(t)&&[1,0,-1].includes(t[0]))
   const r=score(pairs.map(t=>t[0]))
   return {name:x.name,at:x.at||null,...r,
    highErrors:pairs.filter(t=>t[0]===-1&&t[1]===3).length,
    lowHits:pairs.filter(t=>t[0]===1&&t[1]===1).length,
    target:targetNet(r.n),toTarget:Math.max(0,targetNet(r.n)-r.net)}
  }).filter(x=>x.n)
 }
 function score(values){
  let hits=0,errors=0,blank=0
  for(const v of values){
   if(v===1)hits++
   if(v===-1)errors++
   if(v===0)blank++
  }
  const n=hits+errors+blank,net=hits-errors
  return {hits,errors,blank,n,net,precision:pct(hits,hits+errors),rate:pct(net,n)}
 }
 function analyze(data){
  const raw=Array.isArray(data.history)?data.history:[]
  const values=raw.filter(v=>v===1||v===0||v===-1)
  const total=score(values),recent=score(values.slice(-20))
  const previous=values.length>=40?score(values.slice(-40,-20)):null
  const delta=previous?recent.net-previous.net:null
  const weight=recent.n>=5?(1-recent.net/recent.n)*.4:0
  const high=Array.isArray(data.attempts6)?data.attempts6.filter(a=>Array.isArray(a)&&a[2]===3&&[1,-1].includes(a[1])).slice(-20):[]
  const highErrors=high.filter(a=>a[1]===-1).length
  let advice='Resolva mais '+(5-recent.n)+' item(ns) para o primeiro diagnóstico.'
  if(!recent.n)advice='Faça cinco itens de certo ou errado para começar.'
  else if(recent.n>=5){
   if(recent.blank>=recent.n/3)advice='Retome os itens em branco e identifique o conceito que faltou.'
   else if(recent.errors>=recent.n/4)advice='Refaça os erros sem consultar a resposta e explique cada correção.'
   else if(delta<0)advice='Compare os erros dos dois blocos antes de avançar.'
   else advice='Treine com itens inéditos e justifique as respostas.'
  }
  return {total,recent,previous,delta,weight,advice,highErrors,highN:high.length,ignored:raw.length-values.length,target:targetNet(recent.n),toTarget:Math.max(0,targetNet(recent.n)-recent.net),floor:floorNet(recent.n),toFloor:Math.max(0,floorNet(recent.n)-recent.net)}
 }
 function breakdown(r){
  if(!r.n)return '<p>Sem tentativas registradas.</p>'
  const parts=[[r.hits,'acertos'],[r.errors,'erros'],[r.blank,'em branco']]
  return '<div class="scoreStrip" aria-hidden="true">'+parts.map(([n])=>'<i style="width:'+100*n/r.n+'%"></i>').join('')+'</div><p>'+parts.map(([n,label])=>n+' '+label).join(' · ')+'</p><small>Precisão nas marcadas '+r.precision+' · Saldo líquido '+r.rate+'</small>'
 }
 function card(x){
  const {total,recent,previous,delta,advice,highErrors,highN}=x.stats
  const trend=previous?'<p class="comparison">20 anteriores <b>'+sign(previous.net)+'</b> → últimos 20 <b>'+sign(recent.net)+'</b> ('+sign(delta)+' pontos)</p>':'<small>Faltam '+(40-total.n)+' tentativas para comparar dois blocos de 20.</small>'
  return '<article><div class="scoreHead"><h3>'+x.name+'</h3><b>'+(total.n?sign(total.net)+' pts':'Sem dados')+'</b></div>'+breakdown(total)+
   (recent.n?'<p><b>Últimos '+recent.n+'</b> · '+recent.hits+' C / '+recent.errors+' E / '+recent.blank+' B · saldo '+sign(recent.net)+'</p>':'')+trend+
   (recent.n>=5?'<p>Meta de treino nos últimos '+recent.n+': líquido ≥ +'+x.stats.target+' (60%) · '+(x.stats.toTarget?'faltam '+x.stats.toTarget+' ponto(s)':'meta atingida')+'. Piso proporcional dos mínimos (30%): +'+x.stats.floor+(x.stats.toFloor?' · faltam '+x.stats.toFloor:' · atingido')+'.</p>':'')+
   (highN?'<p>Confiança máxima · '+highErrors+' erro(s) em '+highN+' marcações recentes.'+(highErrors?' Revise a justificativa antes de repetir.':'')+'</p>':'')+
   '<p class="recommend">'+advice+'</p></article>'
 }
 function panel(rows,expanded,extra={}){
  const ordered=rows.slice().sort((a,b)=>a.s-b.s)
  const totals=ordered.map(x=>x.stats.total)
  const sum=k=>totals.reduce((n,t)=>n+t[k],0)
  const n=sum('n'),hits=sum('hits'),errors=sum('errors'),net=hits-errors
  const eligible=ordered.filter(x=>x.stats.recent.n>=5).sort((a,b)=>b.stats.weight-a.stats.weight)
  const focus=eligible.length>1&&eligible[0].stats.weight>eligible[1].stats.weight?eligible[0]:null
  return '<details id="performanceANPD" '+(expanded?'open':'')+'><summary>Analista de Desempenho · '+(n?sign(net)+' pontos em '+n+' tentativas':'Ver diagnóstico')+'</summary>'+
   '<div class="scoreHead"><h3>Visão geral</h3><b>'+n+' tentativas</b></div>'+
   breakdown({n,hits,errors,blank:sum('blank'),precision:pct(hits,hits+errors),rate:pct(net,n)})+
   (focus?'<p class="recommend">Menor saldo proporcional recente entre as disciplinas com pelo menos cinco itens · <strong>'+focus.name+'</strong>. O Mentor também considera revisões, erros e aulas em andamento.</p>':'')+
   simSection(extra.sims)+examSection(extra.exam)+
   '<div class="scoreCards">'+ordered.map(card).join('')+'</div>'+
   '<small>C = acertos, E = erros e B = brancos. Saldo = acertos menos erros. O percentual líquido usa todas as tentativas. A precisão exclui brancos. Cada nova tentativa conta, inclusive ao refazer. A comparação segue a ordem de resposta, sem separar por data ou dificuldade. Confiança aparece apenas quando registrada e não aumenta os totais. Simulados lançados manualmente e o acervo separado de questões reais de Direito Digital ficam fora do histórico de treino.</small>'+
   (ordered.some(x=>x.stats.ignored)?'<p>Registros inválidos foram ignorados.</p>':'')+'</details>'
 }
 function simSection(entries){
  const rows=sims(entries)
  if(!rows.length)return '<h3>Ritual semanal · simulados</h3><p>Nenhum simulado registrado nos últimos 7 dias. Faça o simulado da semana pelo Mentor para alimentar este relatório.</p>'
  return '<h3>Ritual semanal · simulados (últimos 7 dias)</h3>'+rows.map(r=>'<p><b>'+r.name+'</b> · líquido '+sign(r.net)+'/'+r.n+' ('+r.rate+') · '+r.blank+' em branco · '+r.highErrors+' erro(s) com confiança alta · '+r.lowHits+' acerto(s) com confiança baixa · meta +'+r.target+(r.toTarget?' · faltam '+r.toTarget:' · atingida')+'</p>').join('')
 }
 function examSection(x){
  if(!x)return '<h3>Simulado integral · mínimos e meta</h3><p>Sem prova integral encerrada. Mínimos objetivos: 10/50 básicos, 21/70 específicos e 36/120 no total. Meta de treino: líquido de 60% (30/42/72).</p>'
  const line=(label,r)=>'<p><b>'+label+'</b> · líquido '+sign(r.net)+'/'+r.n+' · '+r.blank+' em branco · mínimo '+r.minimum+(r.toMinimum?' · faltam '+r.toMinimum:' · atingido')+' · meta de treino +'+r.target+(r.toTarget?' · faltam '+r.toTarget:' · atingida')+'</p>'
  return '<h3>Simulado integral · mínimos e meta</h3>'+line('Básicos',x.basic)+line('Específicos',x.specific)+line('Total',x.total)+
   '<p class="recommend">'+(x.passed?'Mínimos objetivos atingidos nesta prova. Isso não garante classificação.':'Abaixo de algum mínimo objetivo nesta prova. Priorize o bloco com maior distância do mínimo.')+'</p>'
 }
 return {score,analyze,panel,exam,sims,minimums,targetNet}
})()
