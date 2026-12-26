const banco86=(()=>{
 const [paper,keyUrl]=["https://cdn.cebraspe.org.br/concursos/CNMP_23/arquivos/814_CNMP_006_01.PDF#page=4","https://cdn.cebraspe.org.br/concursos/CNMP_23/arquivos/GAB_DEFINITIVO_814_CNMP_006_01.PDF#page=1"]
 const base='https://www.planalto.gov.br/ccivil_03/'
 const extra=[
 [109,'E','Competência para legislar • CF, arts. 5º e 22','A EC 115 assegura proteção aos dados e atribui à União a competência legislativa privativa. O erro do item é propor competência concorrente.',base+'constituicao/emendas/emc/emc115.htm'],
 [119,'C','Início do processo • Lei 9.784, art. 5º','A iniciativa pode partir da Administração ou do interessado. Não restrinja a instauração ao requerimento.',base+'leis/l9784.htm'],
 [120,'E','Recurso contra suspeição rejeitada • Lei 9.784, art. 21','O recurso é cabível. O erro é lhe atribuir efeito suspensivo.',base+'leis/l9784.htm']]
 function list(current){
  const entries=extra.map(([n,k,t,c,law])=>['CNMP · Estatística · 2023',n,k,t,c,paper,keyUrl,law])
  entries.push(...aprofundar94.official.map(item=>item.row))
  if(current===0)for(const [i,n,k,arts,title,note,trap,p,g,date] of exams)entries.push([origins[i]+' · '+date,n,k,title+' · LGPD '+arts.join(', '),note+' '+trap,p,g,null,i===24&&n===88?'Divergência':i===11||i===14?'Múltipla escolha':i===22&&n===98||i===1&&n===93||i===15&&n===68||i===11&&n===39?'Revisar atualização':''])
  if(current===2)for(const [i,n,k,id,t,c,a] of officialItems){
   const [org,p,g]=officialSources[i]
   entries.push([org,n,k,t+' · '+id,c+' '+(a||''),p,g])
  }
  const all=new Map()
  for(const row of entries){
   const ident=row[5].split('#')[0].toLowerCase()+'-'+row[1]
   if(!all.has(ident))all.set(ident,row)
   else if(all.get(ident)[2]!==row[2])all.get(ident)[8]='Divergência'
  }
  return [...all.values()]
 }
 const flag=r=>r[2]==='X'?'Anulada':r[8]||(!['C','E'].includes(r[2])?'Outro formato':!r[6]?'Sem gabarito':'C/E')
 etapasANPD.push(({box,current,previous})=>{
  const root=document.createElement('details')
  root.id='banco86'
  const rows=list(current)
  root.innerHTML='<summary>Banco Cebraspe · '+rows.length+' referências</summary><p>Acervo desta página e itens interdisciplinares do CNMP e da Anatel. Abra o caderno para ler o enunciado original. Os comentários são resumos. Confira a norma aplicável à sua prova.</p><input aria-label="Buscar referências" type="search" placeholder="Órgão, número ou tema"><button aria-pressed="false">Só C/E sem alertas cadastrados</button><p role="status"></p><div></div>'
  const input=root.querySelector('input'),btn=root.querySelector('button'),out=root.querySelector('div')
  let only=false
  function draw(){
   const items=rows.filter(r=>(!only||flag(r)==='C/E')&&[r[0],r[1],r[3],flag(r)].join(' ').toLowerCase().includes(input.value.trim().toLowerCase()))
   root.querySelector('[role=status]').textContent=items.length+' resultados · Sem duplicatas por caderno e número.'
   out.innerHTML=items.map(r=>'<details><summary>'+safe(r[0])+' · '+safe(String(r[1]))+' · '+flag(r)+'</summary><p>'+safe(r[3])+'</p><a target="_blank" rel="noopener" href="'+r[5]+'">Caderno</a> '+(r[7]?'<a target="_blank" rel="noopener" href="'+r[7]+'">Lei seca</a>':'')+'<details><summary>Conferir comentário</summary><p>'+safe(r[2])+' · '+safe(r[4])+'</p>'+(r[6]?'<a target="_blank" rel="noopener" href="'+r[6]+'">Fonte da resposta</a>':'')+'</details></details>').join('')
  }
  input.oninput=draw
  btn.onclick=()=>{only=!only;btn.setAttribute('aria-pressed',String(only));draw()}
  root.ontoggle=()=>{if(root.open)draw()}
  root.open=!!previous.querySelector('#banco86')?.open
  box.append(root)
 })
 return {list,flag}
})()
