const copia810=(()=>{
 const keys=['anpd-1','anpd-eca-1','anpd-digital-1','anpd-mentor-v1','anpd-prova-88']
 const names=['LGPD e edital','ECA Digital','Direito Digital','Mentor','Simulado e textos']
 const undo='anpd-anterior-810'
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
 function validate(pack){
  if(!obj(pack)||pack.format!=='anpd-backup-1'||!Number.isFinite(pack.time)||!obj(pack.data)||Object.keys(pack.data).length!==keys.length)throw Error('Formato inválido')
  for(const [i,k] of keys.entries()){
   if(!Object.hasOwn(pack.data,k))throw Error('Chave ausente')
   const v=pack.data[k]
   if(v===null)continue
   if(!obj(v))throw Error(names[i])
   if(i<3){
    const validIndex=id=>Number.isInteger(id)&&id>=0&&id<[123,95,93][i]
    if(v.errors?.some(id=>!validIndex(id))||v.attempts6!==undefined&&(!Array.isArray(v.attempts6)||!v.attempts6.every(t=>Array.isArray(t)&&validIndex(t[0])&&[-1,0,1].includes(t[1])&&Number.isFinite(t[3]))))throw Error('Histórico incompatível')
    if(v.run&&(!Array.isArray(v.run.ids)||!v.run.ids.every(validIndex)||!Number.isFinite(v.run.total)))throw Error('Sessão incompatível')
    if(v.review?.some(t=>!obj(t)||!Number.isInteger(t.id)))throw Error('Revisões inválidas')
    if((v.subject||'lgpd')!==['lgpd','eca','digital'][i]||!obj(v.done)||!Number.isFinite(v.hours)||!Array.isArray(v.history)||!v.history.every(x=>[-1,0,1].includes(x))||!Array.isArray(v.errors)||!v.errors.every(x=>Number.isInteger(x)&&x>=0)||!Array.isArray(v.review))throw Error(names[i])
    for(const field of ['memory78','coverage83','parts84'])if(v[field]!=null&&!obj(v[field]))throw Error(field)
    if(v.run&&(!Array.isArray(v.run.ids)||!v.run.ids.length||!Number.isInteger(v.run.j)||v.run.j<0||v.run.j>=v.run.ids.length))throw Error('Tentativa inválida')
   }else if(i===3){
    if(!Array.isArray(v.done)||typeof v.day!=='string'||!Number.isFinite(v.minutes))throw Error('Mentor inválido')
   }else if(!prova88.valid(v)||v.texts!==undefined&&(!Array.isArray(v.texts)||v.texts.length!==2||!v.texts.every(t=>obj(t)&&typeof t.body==='string')))throw Error('Prova inválida')
  }
  return pack
 }
 function parse(raw){
  if(typeof raw!=='string'||raw.length>12000000)throw Error('Tamanho inválido')
  return validate(JSON.parse(raw,(k,v)=>{if(['__proto__','constructor','prototype'].includes(k))throw Error('Campo inválido');return v}))
 }
 function snapshot(){
  return validate({format:'anpd-backup-1',time:Date.now(),data:Object.fromEntries(keys.map(k=>[k,JSON.parse(localStorage.getItem(k))]))})
 }
 function apply(pack,selected=keys){
  validate(pack)
  if(!selected.every(k=>keys.includes(k)))throw Error('Origem desconhecida')
  const old=snapshot()
  const put=(k,v)=>v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))
  localStorage.setItem(undo,JSON.stringify(old))
  try{for(const k of selected)put(k,pack.data[k])}
  catch(e){for(const k of selected)localStorage.removeItem(k);for(const k of selected)put(k,old.data[k]);throw e}
 }
 function exportAll(){
  const blob=new Blob([JSON.stringify(snapshot())],{type:'application/json'})
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download='ANPD-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 etapasANPD.push(({box,previous})=>{
  const root=document.createElement('details')
  root.id='copia810';root.open=!!previous.querySelector('#copia810')?.open
  root.innerHTML='<summary>Backup completo e recuperação</summary><p>Inclui as três disciplinas, edital, Mentor, simulado e textos. O JSON contém suas anotações em texto aberto. Guarde em local privado. Importe só arquivos seus. Feche outras abas antes de restaurar.</p><button>Exportar tudo</button><p><label>Restaurar cópia completa <input type="file" accept=".json,application/json"></label></p><button>Desfazer última restauração</button><p role="status"></p>'
  const msg=root.querySelector('[role=status]'),[out,back]=root.querySelectorAll('button')
  function error(e){msg.textContent='Não foi possível concluir. Confira o espaço disponível e o arquivo. '+e.message}
  function restore(pack){
   const missing=keys.filter(k=>pack.data[k]===null).map(k=>names[keys.indexOf(k)])
   if(!confirm('Substituir tudo pela cópia de '+new Date(pack.time).toLocaleString('pt-BR')+'? '+(missing.length?'Ficarão sem dados: '+missing.join(', '):'')))return
   apply(pack);location.reload()
  }
  out.onclick=()=>{try{exportAll()}catch(e){error(e)}}
  back.onclick=()=>{try{restore(parse(localStorage.getItem(undo)))}catch(e){error(e)}}
  try{back.disabled=!localStorage.getItem(undo)}catch{back.disabled=true}
  root.querySelector('input').onchange=async e=>{
   try{const f=e.target.files[0];if(f)restore(parse(await f.text()))}catch(err){error(err)}finally{e.target.value=''}
  }
  box.append(root)
 })
 return {keys,names,validate,snapshot,parse,apply,exportAll,undo}
})()
