// Agenda local por dispositivo. O índice permite ao Mentor ler outras disciplinas sem carregar suas páginas.
const memoriaANPD=(()=>{
 const groups=[[["1","2","3","4","5"],["6","7","8","9","10"],["11","12","13","14","15","16"],["17","18","19","20","21","22"],["23","24","25","26","27","29","30","31","32"],["33","34","35","36"],["37","38","39","40","41"],["42","43","44","45"],["46","47","48","49","50","51"],["52","53","54"],["55-A","55-C","55-D","55-E","55-F","55-G","55-H","55-I"],["55-J","55-K","55-L","55-M","58-A","58-B"],["60","61","62","63","64","65"]],[["L1","L2","L3","L4","L5"],["L6","L7","L8"],["L9","L10","L11","L12","L13","L14","L15"],["L16","L17","L18","L19"],["L20","L21","L22","L23"],["L24","L25","L26"],["L27","L28","L29","L30"],["L31","L32","L33","L34","L35","L36-A"],["L37","L38","L39","L40","L41-A"],["D1","D2","D3","D4","D5","D6","D7","D8"],["D9","D10","D11","D12","D13"],["D14","D15","D16","D17","D18","D19"],["D20","D21","D22","D23"],["D24","D25","D26","D27","D28","D29","D30"],["D31","D32","D33","D34","D35"],["D36","D37","D38","D39","D40"],["D41","D42","D43","D44","D45","D46"],["D47","D48"],["D49","D50","D51","D52","D53","D54"]],[["M1","M2","M3","M4","M5","M6"],["M7","M8","M9"],["M10","M11","M12"],["M13","M14","M15","M16","M17"],["M18","M19","M20","M21"],["M22","M23"],["M24","M25","M26","M27","M28"],["M29","M30","M31","M32"],["R1","R15-A","R16-A","R16-B","R16-C"],["R16-D","R16-E","R16-F"],["R16-G","R16-H","R16-I","R16-J"],["R16-K","R16-L","R16-M","R16-N"],["R16-O","R16-P","R19-A","R20-A"],["V1","V2","V3"],["V4","V5","V6","V7","V8"],["V9","V10","V11"],["V12","V13","V14","V15"],["C12","C20","C21"],["C186","C187","C927"],["U14","U30","U37","U49"],["B2","B4","B5"],["P3","P5","P10","P11"],["G6","G14","G20","G38","G46"],["E22","E26","A9","A11"]]]
 const active=groups.map(a=>new Set(a.flat()))
 const current=()=>['anpd-1','anpd-eca-1','anpd-digital-1'].indexOf(key)
 const day=86400000,exam=Date.parse('2027-04-18T00:00:00-03:00')
 const labels=['Não lembrei','Lembrei com dificuldade','Lembrei bem','Muito fácil']
 // Equações e pesos padrão FSRS-5. https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm
 const w=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621]
 const clamp=n=>Math.min(10,Math.max(1,n)),initial=g=>w[4]-Math.exp(w[5]*(g-1))+1
 const recall=(c,now)=>Math.pow(1+19/81*Math.max(0,now-c.last)/day/c.s,-0.5)
 function limit(now,delay){
  // Antecipar para a véspera. Nas 24 h finais, nunca gerar prazo já vencido.
  return now+Math.min(delay,now<exam-day?Math.max(600000,exam-day-now):Infinity)
 }
 function schedule(prev,grade,now=Date.now(),confidence=0){
  if(!Number.isInteger(grade)||grade<0||grade>3)throw Error('Nota inválida')
  const g=grade+1
  let s=w[grade],difficulty=clamp(initial(g))
  if(prev?.s){
   const D=prev.difficulty,S=prev.s,R=recall(prev,now)
   difficulty=clamp(w[7]*initial(4)+(1-w[7])*(D-w[6]*(g-3)*(10-D)/9))
   s=now-prev.last<day?S*Math.exp(w[17]*(g-3+w[18])):
    g===1?Math.min(S,w[11]*D**(-w[12])*((S+1)**w[13]-1)*Math.exp(w[14]*(1-R))):
    S*(1+Math.exp(w[8])*(11-D)*S**(-w[9])*Math.expm1(w[10]*(1-R))*(g===2?w[15]:g===4?w[16]:1))
   s=Math.max(.01,Math.min(36500,s))
  }
  // Política do concurso sobre o modelo: reaprender em 10 min, início em 1/3/7 dias.
  const days=prev?.s?Math.max(1,Math.round(s)):[0,1,3,7][grade]
  return {s,difficulty,grade,last:now,due:limit(now,grade===0?600000:days*day),strongError:grade===0&&confidence===3}
 }
 function cardId(i){
  if(current()!==0)return readings[i]?.[0]
  if(i>=firstMixed&&bank[i])return 'Q'+i
  const id=articleFor(i)?.id
  return active[0].has(id)?id:null
 }
 const object=x=>x&&typeof x==='object'&&!Array.isArray(x)
 const validDate=n=>Number.isSafeInteger(n)&&n>=0&&n<8640000000000000
 function valid(data){
  const cards=data.memory78
  return cards===undefined||object(cards)&&Object.entries(cards).every(([id,c])=>
   (active[current()].has(id)||current()===0&&/^Q\d+$/.test(id)&&cardId(Number(id.slice(1)))===id)&&
   object(c)&&validDate(c.due)&&(c.s===undefined?c.last===undefined:
    Number.isFinite(c.s)&&c.s>=.01&&c.s<=36500&&Number.isFinite(c.difficulty)&&c.difficulty>=1&&c.difficulty<=10&&
    validDate(c.last)&&c.last<c.due&&[0,1,2,3].includes(c.grade)&&typeof c.strongError==='boolean'))
 }
 function migrate(s,data,useLocal=true){
  if(object(data.memory78))return data.memory78
  let legacy={}
  if(useLocal)try{legacy=JSON.parse(localStorage.getItem('anpd-memoria-v1'))||{}}catch{}
  const cards={}
  groups[s].forEach((ids,i)=>{
   const rows=(Array.isArray(data.review)?data.review:[]).filter(r=>r?.id===i+3)
   if(!rows.length)return
   const old=legacy[s+':'+(i+3)]
   const due=validDate(old?.due)?old.due:Math.min(...rows.filter(r=>!r.ok&&validDate(r.time)).map(r=>r.time))
   if(validDate(due))for(const id of ids)cards[id]={due}
  })
  return cards
 }
 function init(data,useLocal=true){
  if(data.memory78!==undefined)return
  const cards=migrate(current(),data,useLocal)
  if(current()===0)for(const [i,v,c,t] of [...(data.attempts6||[])].reverse()){
   const id=cardId(i)
   if(id&&validDate(t)&&!cards[id])cards[id]={due:limit(t,(v===1?3:1)*day)}
  }
  data.memory78=cards
 }
 function finish(i){
  const now=Date.now()
  for(const id of groups[current()][i-3]||[])d.memory78[id]??={due:limit(now,day)}
 }
 function track(i,v,confidence){
  const id=cardId(i)
  if(!id)return
  const c=confidence??(current()===0?d.attempts6?.at(-1)?.[2]:0)
  const prev=d.memory78[id],now=Date.now()
  // Um acerto repetido logo depois de um erro não dispensa a recuperação ativa.
  if(v===1&&prev?.grade===0)return
  const grade=v===1?(c===1?1:2):0
  if(v===1&&prev?.s&&prev.due>now)return
  d.memory78[id]=schedule(prev,grade,now,v===-1?c:0)
 }
 const sort=(a,b)=>b.risk-a.risk||a.due-b.due
 function assess(s,id,c,now){
   const r=c.s?recall(c,now):null
   const risk=(s!==3&&auditorANPD.caution(s,id)?0.05:0)+(c.strongError?3:0)+(c.grade===0?2:0)+(r===null?0.1:1-r)+Math.min(2,Math.max(0,(now-c.due)/day)/7)
   return {id,due:c.due,r,risk,stable:c.s>=21&&r>=.9&&c.grade>=2,grade:c.grade,strong:c.strongError}
 }
 function queue(s,data,now){
  return Object.entries(migrate(s,data)).filter(([id,c])=>validDate(c?.due)&&(active[s].has(id)||s===0&&/^Q\d+$/.test(id))).map(([id,c])=>{
   return assess(s,id,c,now)
  })
 }
 const entries=(s,data,now=Date.now())=>queue(s,data,now).filter(c=>c.due<=now).sort(sort)
 const date=t=>new Date(t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})
 const title=id=>id.startsWith('Q')?'Treino misto · item '+(Number(id.slice(1))-firstMixed+1):labelArt(id)
 function panel(s,data){
  const now=Date.now(),today=new Date(now),from=today.setHours(0,0,0,0),to=today.setDate(today.getDate()+1)
  const all=queue(s,data,now),due=all.filter(c=>c.due<=now).sort(sort),rated=all.filter(c=>c.r!==null)
  const stable=all.filter(c=>c.stable).length,atRisk=all.filter(c=>c.grade===0||c.r!==null&&c.r<.9).length
  const rate=rated.length?Math.round(100*rated.reduce((n,c)=>n+c.r,0)/rated.length)+'%':'Sem estimativa'
  const later=all.filter(c=>c.due>now).sort((a,b)=>a.due-b.due)
  return '<section class="memoryPanel"><h2>Revisão adaptativa</h2><p><b>'+due.length+' para revisar agora</b> · '+all.filter(c=>c.due<from).length+' de dias anteriores · '+all.filter(c=>c.due>=from&&c.due<to).length+' para hoje</p>'+
   (due.length?btn('Iniciar revisão','memoriaANPD.start()','primary'):'<p>Sem revisões vencidas nesta disciplina.</p>')+
   btn('Atualizar agenda','page(5)')+(later.length?'<p>Próxima · '+safe(title(later[0].id))+' · '+date(later[0].due)+'</p>':'')+
   '<div class="metrics78">'+['Retenção estimada · '+rate,stable+' consolidados',(all.length-stable)+' em aprendizagem',atRisk+' em risco'].map(t=>'<span>'+t+'</span>').join('')+'</div>'+
   '<details><summary>Como a agenda funciona</summary><p>FSRS-5 com pesos padrão. Estimativa sobre '+rated.length+' cartões avaliados. A meta é 90%. Consolidado exige estabilidade de 21 dias, boa lembrança e estimativa na meta. Risco inclui esquecimento ou estimativa abaixo da meta.</p><p>Erros e brancos voltam em 10 minutos. Erros com certeza têm prioridade. A primeira lembrança agenda 1, 3 ou 7 dias, com ajuste para a véspera da prova prevista em 18/04/2027.</p></details>'+
   (all.length?'<details><summary>Agenda por artigo e item</summary>'+due.concat(later).map(c=>'<p>'+safe(title(c.id))+(auditorANPD.caution(s,c.id)?' · Atenção jurídica':'')+' · '+date(c.due)+(c.strong?' · Erro com certeza':c.grade===0?' · Reaprender':'')+'</p>').join('')+'</details>':'<p>Conclua uma aula ou responda a uma questão para começar.</p>')+'</section>'
 }
 let selected=null
 function start(id=entries(current(),d)[0]?.id){
  if(!id)return page(5)
  const row=recordOf(id)?.row,q=id.startsWith('Q')&&bank[Number(id.slice(1))]
  if(!q&&!active[current()].has(id))return page(5)
  selected={id,open:false}
  show(5,'<section class="read recall78">'+tag('Recuperação ativa · '+safe(title(id)))+'<h1>'+safe(q?q[1]:current()!==0?'Certo ou errado? '+row[6].slice(2):row[2])+'</h1><p>Responda de memória antes de conferir.</p>'+
   btn('Conferir resposta','memoriaANPD.reveal()','primary')+'<div id="answer78" aria-live="polite" hidden><p>'+safe(q?(q[0]==='C'?'Certo. ':'Errado. ')+q[2]:(current()!==0?(row[6][0]==='C'?'Certo. ':'Errado. '):'')+row[4])+'</p>'+
   (q?'':auditorANPD.notice(id,false)+'<details><summary>Conferir lei seca no app</summary><div class="statText">'+paint(id)+'</div></details>')+'<h2>Como foi sua lembrança?</h2>'+act(...labels.map((label,g)=>btn(label,'memoriaANPD.grade('+g+')')))+'</div>'+btn('Voltar à agenda','page(5)')+'</section>')
 }
 function reveal(){
  selected.open=true
  $('#answer78').hidden=false
  $('#answer78').querySelectorAll('button').forEach((b,g)=>{
   const next=schedule(d.memory78[selected.id],g)
   b.innerHTML=labels[g]+'<br><small>'+date(next.due)+'</small>'
   b.setAttribute('aria-label',labels[g])
  })
  $('.recall78 .primary').hidden=true
 }
 function grade(g){
  if(!selected?.open||!$('#answer78'))return
  const {id}=selected,prev=d.memory78[id],next=schedule(prev,g)
  d.memory78[id]=next
  if(!save()){
   if(prev)d.memory78[id]=prev
   else delete d.memory78[id]
   return
  }
  selected=null
  page(5)
  $('.memoryPanel').insertAdjacentHTML('afterbegin','<p role="status">'+safe(title(id))+' · Nova revisão em '+date(next.due)+'</p>')
 }
 return {current,init,valid,schedule,assess,queue,entries,sort,cardId,finish,track,panel,start,reveal,grade}
})()
