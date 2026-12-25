// Revisão adaptativa local por recuperação ativa.
const memoriaANPD=(()=>{
 const names=['LGPD','ECA Digital','Direito Digital'],keys=['anpd-1','anpd-eca-1','anpd-digital-1']
 const intervals=[1,3,7,15,30,60],store='anpd-memoria-v1'
 const day=86400000
 const read=()=>{try{return JSON.parse(localStorage.getItem(store)||'{}')||{}}catch{return {}}}
 const save=x=>{try{localStorage.setItem(store,JSON.stringify(x));return true}catch{return false}}
 function schedule(previous,grade,now){
  if(![0,1,2].includes(grade))throw Error('Nota inválida')
  const level=grade===0?0:grade===1?Math.max(0,(previous?.level||0)-1):Math.min(5,(previous?.level??-1)+1)
  return {level,due:now+(grade===0?day:grade===1?3*day:intervals[level]*day),last:now,grade}
 }
 function entries(s,data,now=Date.now()){
  const saved=read()
  const ids=[...new Set((Array.isArray(data.review)?data.review:[]).filter(r=>r&&Number.isInteger(r.id)&&r.id>=3&&Number.isFinite(r.time)).map(r=>r.id))]
  return ids.map(id=>{
   const key=s+':'+id,record=saved[key],legacy=data.review.filter(r=>r.id===id&&!r.ok).map(r=>r.time)
   const due=Number.isFinite(record?.due)?record.due:(legacy.length?Math.min(...legacy):Infinity)
   return {s,id,key,due,level:record?.level??-1}
  }).filter(r=>r.due<=now).sort((a,b)=>a.due-b.due)
 }
 function rate(s,id,grade){
  const all=read(),key=s+':'+id
  all[key]=schedule(all[key],grade,Date.now())
  return save(all)
 }
 function panel(s,data){
  const due=entries(s,data).filter(r=>lessons[r.id])
  return '<section class="memoryPanel"><h2>Revisão adaptativa</h2><p>'+due.length+' assunto(s) para recuperar de memória.</p><small>Leia o título, tente explicar sem consultar e registre como se saiu. A próxima data depende da sua avaliação.</small>'+
   (due.length?'<button class="primary" onclick="memoriaANPD.start()">Iniciar revisão</button>':'<p>Sem revisões vencidas nesta disciplina.</p>')+'</section>'
 }
 const current=()=>keys.indexOf(key)
 function start(){
  const s=current(),q=entries(s,d).filter(r=>lessons[r.id])
  if(!q.length)return page(5)
  const r=q[0],title=lessons[r.id][0]
  show(5,'<div class="read">'+tag(names[s]+' · Recuperação ativa')+'<h1>'+safe(title)+'</h1><p>Explique o conceito, os sujeitos e as exceções sem consultar.</p><details><summary>Conferir conteúdo</summary>'+btn('Abrir aula','lesson('+r.id+',0)')+'</details><p>Como foi sua lembrança?</p>'+act(...['Não lembrei','Lembrei com dificuldade','Lembrei bem'].map((label,g)=>btn(label,'memoriaANPD.grade('+r.id+','+g+')')))+'</div>')
 }
 function grade(id,g){
  if(!rate(current(),id,g)){alert('Não foi possível salvar a revisão.');return}
  start()
 }
 return {schedule,entries,panel,start,grade,current}
})()
