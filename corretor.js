// Correção orientada por rubrica local. A avaliação do conteúdo é feita pelo estudante.
const corretorANPD=(()=>{
 const criteria=[
  ['Atendimento ao comando','Respondi a todos os verbos e pontos do enunciado.'],
  ['Fundamentação','Identifiquei os dispositivos pertinentes e expliquei sua relação com a resposta.'],
  ['Desenvolvimento','Apliquei os conceitos ao caso ou sustentei minha tese com argumentos.'],
  ['Organização','Organizei introdução, desenvolvimento e conclusão com clareza.'],
  ['Língua portuguesa','Revisei concordância, pontuação e precisão dos termos.']
 ]
 function inspect(text){
  const lines=text.split('\n').filter(x=>x.trim()).length
  const words=text.trim()?text.trim().split(/\s+/).length:0
  return {lines,words,over:lines>20}
 }
 function panel(){
  const el=document.querySelector('main textarea')
  if(!el)return
  const box=document.createElement('section')
  box.className='writingReview'
  box.innerHTML='<h2>Corretor de Discursivas</h2><p>Revise sua resposta com a rubrica. A avaliação é uma autoavaliação guiada.</p><p class="writingStats" role="status"></p><details><summary>Conferir critérios</summary>'+criteria.map(([title,desc])=>'<label><input type="checkbox"> <span><b>'+title+'</b> · '+desc+'</span></label>').join('')+'<p class="writingResult" role="status"></p></details>'
  el.after(box)
  const update=()=>{
   const m=inspect(el.value)
   box.querySelector('.writingStats').textContent=m.words+' palavras · '+m.lines+' linhas manuais'+(m.over?' · Acima de 20 linhas.':'')
   const checked=box.querySelectorAll('input:checked').length
   box.querySelector('.writingResult').textContent=checked+' de '+criteria.length+' critérios conferidos.'
  }
  el.addEventListener('input',update)
  box.addEventListener('change',update)
  update()
 }
 return {inspect,panel,criteria}
})()
