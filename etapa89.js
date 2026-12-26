// Os dois textos compartilham o relógio e o salvamento do caderno.
const textos89=(()=>{
 const tasks=[
 ['Redação · conhecimentos básicos','Discuta como compatibilizar transparência pública e privacidade. Aborde a finalidade do acesso, a proteção de terceiros e uma solução para divulgar parcialmente um documento.','Defenda uma tese e conecte cada argumento à solução. Confira os arts. 7º e 31 da LAI e o art. 23 da LGPD.'],
 ['Situação-problema · Direito','Um município enviou uma planilha com dados de saúde de crianças a destinatários externos por engano. Fundamente a classificação dos dados, indique quem deve avaliar o risco e descreva as providências de contenção e comunicação.','Distinga controlador e operador, examine o melhor interesse e justifique o risco relevante. Consulte os arts. 5º, 11, 14 e 48 da LGPD e a Resolução ANPD 15/2024.']]
 function grade(t){
  if(!t?.body?.trim()||t.off)return 0
  const n=t.body.split('\n').slice(0,20).filter(s=>s.trim()).length
  if(!n)return 0
  if(t.nc==null||t.ne==null||t.nc===''||t.ne===''||!Number.isFinite(+t.nc)||+t.nc<0||+t.nc>20||!Number.isInteger(+t.ne)||+t.ne<0)return null
  return Math.max(0,+t.nc-4*t.ne/n)
 }
 prova88.writing=(dlg,x,write,done)=>{
  if(!Array.isArray(x.texts))x.texts=[{body:''},{body:''}]
  const sec=document.createElement('section')
  sec.id='textos89'
  sec.innerHTML='<h3>Discursiva · 40 pontos</h3><p>Até 20 linhas por texto. Use Enter para separar linhas. A quebra visual não entra na contagem. O excedente fica fora da correção. Use apenas casos fictícios.</p>'
  const result=document.createElement('p')
  result.setAttribute('role','status')
  const update=()=>{
   const scores=x.texts.map(grade)
   if(scores.includes(null)){result.textContent='Informe conteúdo de 0 a 20 e número inteiro de erros para os textos respondidos.';return}
   const total=scores[0]+scores[1]
   result.textContent='Estimativa pessoal · '+scores.map(n=>n.toFixed(2)).join(' + ')+' = '+total.toFixed(2)+'/40 · '+(total>=20?'atingiu':'não atingiu')+' o mínimo de 20.'
  }
  tasks.forEach(([name,q,guide],i)=>{
   const t=x.texts[i],part=document.createElement('details')
   part.open=!done
   part.innerHTML='<summary>'+name+'</summary><p>'+q+'</p><textarea rows="10" aria-label="'+name+'" maxlength="6000"></textarea><p role="status"></p>'
   const area=part.querySelector('textarea')
   area.value=t.body
   area.readOnly=done
   const count=()=>{const n=area.value?area.value.split('\n').length:0;part.querySelector('[role=status]').textContent=n+'/20 linhas'+(n>20?' · excedente ignorado':'')}
   count()
   area.oninput=()=>{
    if(done||Date.now()>=x.end){area.value=t.body;return}
    t.body=area.value;count();write()
   }
   if(done){
    part.insertAdjacentHTML('beforeend','<p>'+guide+'</p><p>Autoavaliação · conteúdo menos quatro vezes os erros de linguagem divididos pelas linhas efetivamente escritas. Piso zero. A contagem usa as linhas não vazias das primeiras 20.</p>')
    for(const [field,label] of [['nc','Conteúdo (0–20)'],['ne','Erros de linguagem'],['off','Fuga ao tema']]){
     const l=document.createElement('label'),el=document.createElement('input')
     l.style.display='block';l.textContent=label+' '
     el.type=field==='off'?'checkbox':'number'
     if(field==='off')el.checked=!!t.off
     else{el.min=0;el.step=field==='nc'?'0.01':'1';if(field==='nc')el.max=20;el.value=t[field]??''}
     el.oninput=()=>{t[field]=field==='off'?el.checked:el.value;write();update()}
     l.append(el);part.append(l)
    }
   }
   sec.append(part)
  })
  if(done){sec.append(result);update()}
  dlg.append(sec)
 }
 return {grade}
})()
