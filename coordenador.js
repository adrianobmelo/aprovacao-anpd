// Registro único de tentativas autorais por disciplina e dia local.
const coordenadorANPD=(()=>{
 const day=()=>new Date().toLocaleDateString('pt-BR')
 function seen(data){
  const log=data.activity801
  return new Set(log?.day===day()&&Array.isArray(log.ids)?log.ids:[])
 }
 function valid(x){
  const a=x.activity801
  return a===undefined||!!a&&typeof a.day==='string'&&a.day.length<=20&&Array.isArray(a.ids)&&
   a.ids.length<=bank.length&&new Set(a.ids).size===a.ids.length&&a.ids.every(id=>Number.isInteger(id)&&id>=0&&!!bank[id])
 }
 function pending(data){
  const used=seen(data)
  return [...new Set(Array.isArray(data.errors)?data.errors:[])].filter(id=>!used.has(id))
 }
 function priority(){
  const sure=new Set()
  for(const [id,v,c] of d.attempts6||[]){
   if(v===-1&&c===3)sure.add(id)
   else sure.delete(id)
  }
  const missed=new Set(d.errors)
  return id=>missed.has(id)?sure.has(id)?2:1:0
 }
 function select(pool,size,shift=0){
  const used=seen(d),rank=priority()
  return [...new Set(pool.slice(shift).concat(pool.slice(0,shift)))].filter(i=>!used.has(i))
   .sort((a,b)=>rank(b)-rank(a)).slice(0,size)
 }
 function errors(){
  if(d.run)return quiz()
  const ids=select(d.errors,5)
  if(!ids.length)return page(3)
  if(persist(()=>{d.run={ids,j:0,total:0}}))quiz()
 }
 // A transação conserva o objeto global e as sessões já abertas. Em caso de
 // falha, nenhuma alteração de pontuação, agenda, confiança ou sessão sobrevive.
 function persist(change){
  const before=JSON.parse(JSON.stringify(d))
  const sessions={run:d.run,runAdm952:d.runAdm952}
  function rollback(){
   for(const k of Object.keys(d))delete d[k]
   Object.assign(d,before)
   for(const [k,session] of Object.entries(sessions))if(session&&typeof session==='object'&&d[k]&&typeof d[k]==='object'){
    for(const p of Object.keys(session))delete session[p]
    Object.assign(session,d[k]);d[k]=session
   }
  }
  try{
   if(change()!==false&&save())return true
  }catch(e){rollback();throw e}
  rollback()
  return false
 }
 const answered=new WeakSet()
 function record(id,k,target,run=null){
  const box=run?null:$(target)
  if(!bank[id]||![0,1,2].includes(k)||(run?run.a||run!==d.run||run.ids?.[run.j]!==id:!box||answered.has(box)))return
  const a='CEB'[k],v=k===2?0:a===bank[id][0]?1:-1
  if(run?.trap80&&run.pick80===undefined&&k!==2){alert('Escolha o trecho decisivo antes de julgar.');return}
  if(!persist(()=>{
   if(key==='anpd-1'&&!track6(id,v,target))return false
   if(run){run.a=a;run.total+=v}
   commit(id,v)
  }))return
  if(box)answered.add(box)
  return v
 }
 function commit(id,v,confidence){
  if(key==='anpd-1'){
   if(confidence!==undefined)(d.attempts6??=[]).push([id,v,confidence,Date.now()])
   tally(id,v)
  }
  const ids=seen(d)
  ids.add(id)
  d.activity801={day:day(),ids:[...ids]}
  d.history.push(v)
  memoriaANPD.track(id,v,confidence)
  d.errors=d.errors.filter(x=>x!==id)
  if(v!==1)d.errors.push(id)
 }
 function answer(i){
  const r=d.run
  if(r&&record(r.ids[r.j],i,'main',r)!==undefined)quiz()
 }
 function notice(){
  const n=seen(d).size
  return n?'<p role="status">'+n+' itens distintos respondidos hoje. As sugestões evitam repetições. Para refazer, use o treino manual ou o caderno de erros. As revisões seguem a agenda.</p>':''
 }
 return {commit,answer,record,valid,seen,pending,priority,select,errors,notice,persist}
})()
