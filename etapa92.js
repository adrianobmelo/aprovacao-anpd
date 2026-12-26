etapasANPD.push(({box})=>{
 const menu=document.createElement('div')
 menu.className='atalhos92'
 menu.setAttribute('role','group')
 menu.setAttribute('aria-label','Atalhos de estudo')
 const targets=[['edital83','Cobertura'],['mapa84','Subitens'],['dominio85','Revisão'],['banco86','Provas anteriores'],['trilhas87','Aulas iniciais'],['prova88','Simulado e textos'],['copia810','Backup'],['sync90','Sincronizar'],['tutor91','Tutor']]
 for(const [id,name] of targets){
  const target=box.querySelector('#'+id)
  if(!target)continue
  const b=document.createElement('button')
  b.textContent=name;b.setAttribute('aria-controls',id)
  b.onclick=()=>{
   target.open=true
   target.querySelector('summary').focus({preventScroll:true})
   target.scrollIntoView({block:'start'})
  }
  menu.append(b)
 }
 box.querySelector('.nextMentor')?.after(menu)
 if(!menu.parentElement)box.querySelector('.mentorTop').after(menu)
})
