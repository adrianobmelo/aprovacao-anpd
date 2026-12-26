// Usa os cartões do curso associado. Não soma cartões repetidos entre tópicos.
const dominio85=(()=>{
 const groups=[[["1","2","3","4","5"],["6","7","8","9","10"],["11","12","13","14","15","16"],["17","18","19","20","21","22"],["23","24","25","26","27","29","30","31","32"],["33","34","35","36"],["37","38","39","40","41"],["42","43","44","45"],["46","47","48","49","50","51"],["52","53","54"],["55-A","55-C","55-D","55-E","55-F","55-G","55-H","55-I"],["55-J","55-K","55-L","55-M","58-A","58-B"],["60","61","62","63","64","65"]],[["L1","L2","L3","L4","L5"],["L6","L7","L8"],["L9","L10","L11","L12","L13","L14","L15"],["L16","L17","L18","L19"],["L20","L21","L22","L23"],["L24","L25","L26"],["L27","L28","L29","L30"],["L31","L32","L33","L34","L35","L36-A"],["L37","L38","L39","L40","L41-A"],["D1","D2","D3","D4","D5","D6","D7","D8"],["D9","D10","D11","D12","D13"],["D14","D15","D16","D17","D18","D19"],["D20","D21","D22","D23"],["D24","D25","D26","D27","D28","D29","D30"],["D31","D32","D33","D34","D35"],["D36","D37","D38","D39","D40"],["D41","D42","D43","D44","D45","D46"],["D47","D48"],["D49","D50","D51","D52","D53","D54"]],[["M1","M2","M3","M4","M5","M6"],["M7","M8","M9"],["M10","M11","M12"],["M13","M14","M15","M16","M17"],["M18","M19","M20","M21"],["M22","M23"],["M24","M25","M26","M27","M28"],["M29","M30","M31","M32"],["R1","R15-A","R16-A","R16-B","R16-C"],["R16-D","R16-E","R16-F"],["R16-G","R16-H","R16-I","R16-J"],["R16-K","R16-L","R16-M","R16-N"],["R16-O","R16-P","R19-A","R20-A"],["V1","V2","V3"],["V4","V5","V6","V7","V8"],["V9","V10","V11"],["V12","V13","V14","V15"],["C12","C20","C21"],["C186","C187","C927"],["U14","U30","U37","U49"],["B2","B4","B5"],["P3","P5","P10","P11"],["G6","G14","G20","G38","G46"],["E22","E26","A9","A11"]]]
 function score(id,data,now=Date.now()){
  const s=mapa84.subject(id)
  const ids=[...new Set(mapa84.lessons(id).flatMap(i=>groups[s][i-3]))]
  const cards=ids.map(k=>data?.memory78?.[k]).filter(c=>c&&Number.isFinite(c.s)&&c.s>0&&Number.isFinite(c.last)&&c.last<=now)
  const due=cards.filter(c=>c.due<=now).length
  const misses=cards.filter(c=>c.grade===0).length
  const retention=cards.length?Math.round(100*cards.reduce((a,c)=>a+Math.pow(1+19/81*(now-c.last)/86400000/c.s,-.5),0)/cards.length):null
  const status=!cards.length?'Sem dados':due||misses?'Revisar':cards.length<3||cards.length<ids.length/2?'Amostra parcial':retention>=90?'Manter':'Reforçar'
  return {retention,status,due,misses,n:cards.length,total:ids.length}
 }
 etapasANPD.push(({box,current,read,subjects,syllabus83,previous})=>{
  const data=subjects.map((a,i)=>i===current?d:read(a[1]))
  const rows=syllabus83.flatMap(g=>g.items.map(t=>({g,t,s:mapa84.subject(t.id)}))).filter(x=>mapa84.lessons(x.t.id).length)
   .map(x=>({...x,...score(x.t.id,data[x.s])})).sort((a,b)=>b.due-a.due||b.misses-a.misses||(a.retention??101)-(b.retention??101))
  const root=document.createElement('details')
  root.id='dominio85'
  root.open=!!previous.querySelector('#dominio85')?.open
  root.innerHTML='<summary>Domínio por tópico · '+rows.filter(x=>x.status==='Revisar').length+' para revisar</summary><p>Indicador indireto das aulas vinculadas. A retenção estima a chance média de lembrar os cartões avaliados. Não é percentual de acertos. Um cartão pode aparecer em vários temas.</p><p>'+rows.filter(x=>x.n).length+' de '+rows.length+' temas vinculados têm avaliações. Os demais tópicos do edital ficam fora da estimativa.</p><button>Priorizar revisões</button><div></div>'
  const btn=root.querySelector('button'),list=root.querySelector('div')
  let focus=false
  function show(){
   const visible=focus?rows.filter(x=>x.status==='Revisar'||x.status==='Reforçar'):rows
   list.innerHTML=visible.map(x=>'<section><small>'+x.g.title+' · '+x.status+'</small><h4>'+x.t.text+'</h4><p>'+x.n+'/'+x.total+' cartões avaliados'+(x.n?' · retenção '+x.retention+'% · vencidos '+x.due+' · última resposta sem recuperação em '+x.misses:'')+'</p><a href="'+subjects[x.s][2]+'#aula84-'+mapa84.lessons(x.t.id)[0]+'">Abrir aula de referência</a></section>').join('')||'<p>Nenhum reforço identificado nos cartões avaliados.</p>'
  }
  btn.onclick=()=>{focus=!focus;btn.textContent=focus?'Ver todos':'Priorizar revisões';show()}
  root.ontoggle=()=>{if(root.open)show()}
  box.append(root)
 })
 return {score}
})()
