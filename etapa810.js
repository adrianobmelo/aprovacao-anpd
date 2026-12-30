const copia810=(()=>{
 const keys=['anpd-1','anpd-eca-1','anpd-digital-1','anpd-mentor-v1','anpd-prova-88']
 const names=['LGPD, Português, Ética e edital','ECA Digital','Direito Digital','Mentor','Simulado e textos']
 const undo='anpd-anterior-810'
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
 const maxJSON=12000000
 const badKeys=new Set(['__proto__','constructor','prototype'])
 const date=n=>Number.isSafeInteger(n)&&n>=0&&n<8640000000000000
 const whole=n=>Number.isSafeInteger(n)&&n>=0
 function safeTree(value){
  const stack=[[value,0]],seen=new Set()
  while(stack.length){
   const [v,depth]=stack.pop()
   if(depth>128)throw Error('Estrutura excessivamente profunda')
   if(v===null||typeof v!=='object')continue
   if(seen.has(v))throw Error('Estrutura não é JSON')
   seen.add(v)
   for(const k of Object.keys(v)){
    if(badKeys.has(k))throw Error('Campo inválido')
    stack.push([v[k],depth+1])
   }
  }
  return value
 }
 function readJSON(raw){
  if(typeof raw!=='string'||raw.length>maxJSON)throw Error('Tamanho inválido')
  return safeTree(JSON.parse(raw,(k,v)=>{if(badKeys.has(k))throw Error('Campo inválido');return v}))
 }
 function admin(v){
  const known=id=>typeof id==='string'&&administrativo95.catalog.has(id)
  if(v.admin95!==undefined&&(!obj(v.admin95)||!Object.entries(v.admin95).every(([id,c])=>
   known(id)&&obj(c)&&Number.isFinite(c.s)&&c.s>0&&c.s<=36500&&Number.isFinite(c.difficulty)&&c.difficulty>=1&&c.difficulty<=10&&
   date(c.last)&&date(c.due)&&c.due>c.last&&[0,1,2,3].includes(c.grade)&&typeof c.strongError==='boolean'&&whole(c.hits)&&whole(c.total)&&c.total>0&&c.hits<=c.total)))
   throw Error('Revisões administrativas inválidas')
  if(v.runAdm952!==undefined){
   const r=v.runAdm952
   if(!obj(r)||!Array.isArray(r.ids)||!r.ids.length||new Set(r.ids).size!==r.ids.length||!r.ids.every(known)||
    !whole(r.j)||r.j>=r.ids.length||!whole(r.hits)||r.hits>r.j+Number(r.answer!==undefined)||
    r.answer!==undefined&&(typeof r.answer!=='string'||!r.answer.trim()))throw Error('Treino administrativo inválido')
  }
  if(v.notesAdm952!==undefined&&(!obj(v.notesAdm952)||!Object.entries(v.notesAdm952).every(([id,n])=>known(id)&&typeof n==='string')))
   throw Error('Anotações administrativas inválidas')
  if(v.textAdm952!==undefined&&typeof v.textAdm952!=='string')throw Error('Discursiva administrativa inválida')
 }
 function validateSubject(v,k){
  const i=keys.indexOf(k)
  if(i<0||i>2||!obj(v))throw Error('Disciplina inválida')
  safeTree(v)
  const validIndex=id=>whole(id)&&id<[170,134,123][i] // bancos com reforços 10.3/10.4 ao final, IDs anteriores preservados
  const validLesson=id=>whole(id)&&id<[16,22,27][i]
  if((v.subject||'lgpd')!==['lgpd','eca','digital'][i]||!obj(v.done)||!Number.isFinite(v.hours)||
   !Array.isArray(v.history)||!v.history.every(x=>[-1,0,1].includes(x))||!Array.isArray(v.errors)||!v.errors.every(validIndex)||
   !Array.isArray(v.review)||!v.review.every(r=>obj(r)&&validLesson(r.id)))throw Error(names[i]+' incompatível')
  if(v.attempts6!==undefined&&(!Array.isArray(v.attempts6)||!v.attempts6.every(t=>Array.isArray(t)&&validIndex(t[0])&&[-1,0,1].includes(t[1])&&[null,0,1,2,3].includes(t[2])&&date(t[3]))))
   throw Error('Histórico incompatível')
  for(const field of ['coverage83','parts84'])if(v[field]!==undefined&&(!obj(v[field])||!Object.values(v[field]).every(x=>typeof x==='boolean')))throw Error(field)
  if(v.memory78!==undefined&&(!obj(v.memory78)||!Object.values(v.memory78).every(c=>obj(c)&&date(c.due)&&
   (c.s===undefined?c.last===undefined:Number.isFinite(c.s)&&c.s>=.01&&c.s<=36500&&Number.isFinite(c.difficulty)&&c.difficulty>=1&&c.difficulty<=10&&
   date(c.last)&&c.last<c.due&&[0,1,2,3].includes(c.grade)&&typeof c.strongError==='boolean'))))throw Error('Cartões de revisão inválidos')
  if(v.activity801!==undefined&&(!obj(v.activity801)||typeof v.activity801.day!=='string'||v.activity801.day.length>20||
   !Array.isArray(v.activity801.ids)||new Set(v.activity801.ids).size!==v.activity801.ids.length||!v.activity801.ids.every(validIndex)))throw Error('Atividade incompatível')
  if(v.pos!==undefined&&(!obj(v.pos)||!Object.entries(v.pos).every(([n,j])=>/^\d+$/.test(n)&&validLesson(+n)&&whole(j))))throw Error('Posição inválida')
  const validIds=ids=>Array.isArray(ids)&&ids.length>0&&new Set(ids).size===ids.length&&ids.every(validIndex)
  const validSheet=r=>obj(r)&&validIds(r.ids)&&[10,20,30,50].includes(r.ids.length)&&date(r.start81)&&r.start81>0&&r.end81===r.start81+r.ids.length*90000&&
   Array.isArray(r.sheet81)&&r.sheet81.length===r.ids.length&&r.sheet81.every(t=>Array.isArray(t)&&t.length===4&&[null,0,1,2].includes(t[0])&&
    [0,1,2,3].includes(t[1])&&typeof t[2]==='boolean'&&[0,1,2,3,4].includes(t[3]))
  if(v.run!==undefined&&v.run!==null){
   const r=v.run
   if(!obj(r)||!validIds(r.ids)||!whole(r.j)||r.j>=r.ids.length||!Number.isSafeInteger(r.total)||Math.abs(r.total)>r.ids.length||
    r.a!==undefined&&!['C','E','B'].includes(r.a)||r.sheet81!==undefined&&(!validSheet(r)||r.a!==undefined||r.trap80))throw Error('Sessão incompatível')
  }
  if(v.reports81!==undefined&&(!Array.isArray(v.reports81)||v.reports81.length>20||!v.reports81.every(r=>validSheet(r)&&date(r.closed81)&&r.closed81>=r.start81&&r.closed81<=r.end81&&
   (r.result105===undefined||obj(r.result105)&&Array.isArray(r.result105.pairs)&&r.result105.pairs.length===r.ids.length&&r.result105.pairs.every(t=>Array.isArray(t)&&[1,0,-1].includes(t[0])&&[0,1,2,3].includes(t[1]))))))
   throw Error('Relatórios incompatíveis')
  if(v.cf99!==undefined&&(i!==0||!cursoCF.valid(v.cf99)))throw Error('Progresso de Constitucional inválido')
  if(v.rg100!==undefined&&(i!==0||!cursoRG.valid(v.rg100)))throw Error('Progresso de Regulação inválido')
  if(v.pb101!==undefined&&(i!==0||!cursoPB.valid(v.pb101)))throw Error('Progresso de Proteção de Dados inválido')
  if(v.et97!==undefined&&(i!==0||!cursoET.valid(v.et97)))throw Error('Progresso de Ética inválido')
  if(v.pt96!==undefined&&(i!==0||!cursoPT.valid(v.pt96)))throw Error('Progresso de Português inválido')
  admin(v)
  // Os validadores dependentes do acervo precisam da página da disciplina correspondente.
  if(typeof key!=='undefined'&&key===k){
   if(!simuladoANPD.valid(v)||!coordenadorANPD.valid(v)||!armadilhasCE.valid(v)||!memoriaANPD.valid(v)||!auditorANPD.valid(v)||!corretorANPD.valid(v)||
    i===0&&!valid6(v)||v.pos&&Object.entries(v.pos).some(([n,j])=>!lessons[n]||j>=lessons[n][1].length)||
    v.review.some(r=>!lessons[r.id]))throw Error('Dados incompatíveis com o acervo')
  }
  return v
 }
 function validate(pack){
  safeTree(pack)
  if(!obj(pack)||pack.format!=='anpd-backup-1'||!date(pack.time)||!obj(pack.data)||Object.keys(pack.data).length!==keys.length)throw Error('Formato inválido')
  for(const [i,k] of keys.entries()){
   if(!Object.hasOwn(pack.data,k))throw Error('Chave ausente')
   const v=pack.data[k]
   if(v===null)continue
   if(!obj(v))throw Error(names[i])
   if(i<3)validateSubject(v,k)
   else if(i===3){
    if(!Array.isArray(v.done)||typeof v.day!=='string'||!Number.isFinite(v.minutes))throw Error('Mentor inválido')
   }else if(!prova88.valid(v)||v.texts!==undefined&&(!Array.isArray(v.texts)||v.texts.length!==2||!v.texts.every(t=>obj(t)&&typeof t.body==='string')))throw Error('Prova inválida')
  }
  return pack
 }
 function parse(raw){return validate(readJSON(raw))}
 function parseSubject(raw,k){return validateSubject(readJSON(raw),k)}
 function restoreCurrent(value){
  validateSubject(value,key)
  memoriaANPD.init(value,false)
  validateSubject(value,key)
  // Persiste antes de tocar o objeto atual. save informa a falha sem avançar.
  if(!save(value))return false
  for(const k of Object.keys(d))delete d[k]
  Object.assign(d,value)
  return true
 }
 function rawSnapshot(){
  return Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]))
 }
 function snapshotFrom(raw){
  return validate({format:'anpd-backup-1',time:Date.now(),data:Object.fromEntries(keys.map(k=>[k,raw[k]===null?null:readJSON(raw[k])]))})
 }
 function snapshot(){return snapshotFrom(rawSnapshot())}
 function recovery(raw){
  try{return snapshotFrom(raw)}catch{return {format:'anpd-recovery-1',time:Date.now(),data:raw}}
 }
 function apply(pack,selected=keys){
  validate(pack)
  if(!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||!selected.every(k=>keys.includes(k)))throw Error('Seleção inválida')
  const oldRaw=rawSnapshot(),old=recovery(oldRaw)
  const before=new Map(selected.map(k=>[k,oldRaw[k]]))
  const previousUndo=localStorage.getItem(undo)
  const raw=(k,v)=>v===null?localStorage.removeItem(k):localStorage.setItem(k,v)
  const changes=selected.map(k=>[k,pack.data[k]===null?null:JSON.stringify(pack.data[k])]).filter(([k,v])=>v!==before.get(k))
  if(!changes.length)return
  // Se nem a cópia de segurança cabe, não toca nos dados.
  localStorage.setItem(undo,JSON.stringify(old))
  const written=[]
  try{
   for(const [k,v] of changes){raw(k,v);written.push(k)}
  }catch(e){
   // setItem/removeItem são atômicos por chave. Reverte apenas as chaves já escritas, na ordem inversa.
   let rollback=true
   for(const k of written.reverse())try{raw(k,before.get(k))}catch{rollback=false}
   if(rollback)try{raw(undo,previousUndo)}catch{}
   if(!rollback)throw Error('Falha ao reverter. A cópia anterior está em Backup completo; não feche esta página.')
   throw e
  }
 }

 function downloadPack(pack){
  const blob=new Blob([JSON.stringify(pack)],{type:'application/json'})
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download='ANPD-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  return pack.format
 }
 function exportAll(){
  const raw=rawSnapshot()
  // Include o progresso em memória, inclusive quando o armazenamento não conseguiu salvá-lo.
  if(typeof key!=='undefined'&&keys.slice(0,3).includes(key)&&typeof d!=='undefined')raw[key]=JSON.stringify(d)
  return downloadPack(recovery(raw))
 }
 function exportPrevious(){
  return downloadPack(readJSON(localStorage.getItem(undo)))
 }
 etapasANPD.push(({box,previous})=>{
  const root=document.createElement('details')
  root.id='copia810';root.open=!!previous.querySelector('#copia810')?.open
  root.innerHTML='<summary>Backup completo e recuperação</summary><p>Inclui as seis áreas, edital, Mentor, simulado e textos. O JSON contém suas anotações em texto aberto. Guarde em local privado. Importe só arquivos seus. Feche outras abas antes de restaurar.</p><button>Exportar tudo</button><p><label>Restaurar cópia completa <input type="file" accept=".json,application/json"></label></p><button>Desfazer última restauração</button> <button>Exportar cópia anterior</button><p role="status"></p>'
  const msg=root.querySelector('[role=status]'),[out,back,previousCopy]=root.querySelectorAll('button')
  function error(e){msg.textContent='Não foi possível concluir. Confira o espaço disponível e o arquivo. '+e.message}
  function restore(pack){
   const missing=keys.filter(k=>pack.data[k]===null).map(k=>names[keys.indexOf(k)])
   if(!confirm('Substituir tudo pela cópia de '+new Date(pack.time).toLocaleString('pt-BR')+'? '+(missing.length?'Ficarão sem dados: '+missing.join(', '):'')))return
   apply(pack);location.reload()
  }
  out.onclick=()=>{try{msg.textContent=exportAll()==='anpd-recovery-1'?'Arquivo de recuperação exportado: dados inválidos preservados para análise, não podem ser restaurados diretamente.':'Cópia exportada.'}catch(e){error(e)}}
  back.onclick=()=>{try{const raw=localStorage.getItem(undo);if(JSON.parse(raw)?.format==='anpd-recovery-1')throw Error('A cópia anterior contém dados inválidos; use Exportar cópia anterior para preservá-la.');restore(parse(raw))}catch(e){error(e)}}
  previousCopy.onclick=()=>{try{exportPrevious();msg.textContent='Cópia anterior exportada.'}catch(e){error(e)}}
  try{back.disabled=previousCopy.disabled=!localStorage.getItem(undo)}catch{back.disabled=previousCopy.disabled=true}
  root.querySelector('input').onchange=async e=>{
   try{const f=e.target.files[0];if(f)restore(parse(await f.text()))}catch(err){error(err)}finally{e.target.value=''}
  }
  box.append(root)
 })
 return {keys,names,validate,validateSubject,snapshot,parse,parseSubject,restoreCurrent,apply,exportAll,exportPrevious,undo}
})()
