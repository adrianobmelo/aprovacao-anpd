// Treino local. Resultados e retomada usam o mesmo fluxo das questões da disciplina.
const especialistaCE=(()=>{
 const patterns=[
  ['Alcance da regra',/\b(?:sempre|nunca|todos?|todas?|qualquer|apenas|somente|exclusivamente|necessariamente|obrigatoriamente|jamais|nenhum|toda|única)\b/iu,'Procure uma exceção. O termo amplo, sozinho, não torna o item errado.'],
  ['Condições e exceções',/\b(?:salvo|exceto|independe|independentemente|dispensa|mesmo|desde que|quando|sem|caso)\b/i,'Separe a regra da condição e confira se a exceção foi preservada.'],
  ['Prazos e quantidades',/\b(?:dias?|meses|anos?|horas?|prazo|percentual|milhões|mínimo|máximo)\b|\d\s*%/i,'Confira a unidade, o limite e o evento que inicia a contagem.'],
  ['Permissão e dever',/\b(?:pode|podem|deve|devem|vedado|permitido|obrigado|exige|proibido|poderá|deverá)\b/i,'Identifique quem pratica o ato e se a regra permite, exige ou proíbe a conduta.'],
  ['Conceitos e sujeitos',null,'Reescreva a afirmação com suas palavras e confira quem faz o quê.']
 ]
 const classify=q=>patterns.findIndex(([,re])=>!re||re.test(q))
 const valid=id=>Number.isInteger(id)&&id>=0&&bank[id]&&!/revogad[oa]|contém uma obrigação vigente na LGPD/i.test(bank[id][1])&&['C','E'].includes(bank[id][0])
 function pending(){
  const ids=new Set(d.errors.filter(valid))
  return patterns.map((_,i)=>[...ids].filter(id=>classify(bank[id][1])===i))
 }
 function choose(){
  const groups=pending()
  return groups.some(g=>g.length)?groups.findIndex(g=>g.length===Math.max(...groups.map(x=>x.length))):-1
 }
 function training(mode=-1,size=5){
  if(d.run)return quiz()
  const pool=bank.map((_,i)=>i).filter(i=>valid(i)&&(mode<0||classify(bank[i][1])===mode))
  const missed=new Set(d.errors)
  const sure=new Set((d.attempts6||[]).filter(a=>a[1]===-1&&a[2]===3).map(a=>a[0]))
  const rank=i=>missed.has(i)?(sure.has(i)?2:1):0
  const shift=d.history.length%Math.max(1,pool.length)
  const ids=pool.slice(shift).concat(pool.slice(0,shift)).sort((a,b)=>rank(b)-rank(a)).slice(0,size)
  if(!ids.length)return page(3)
  d.run={ids,j:0,total:0}
  save();quiz()
 }
 function feedback(id){
  const [title,,tip]=patterns[classify(bank[id][1])]
  return '<div class="ceTip"><b>Leitura do item · '+title+'</b><p>'+tip+'</p></div>'
 }
 function ranking(){
  const lg=key==='anpd-1'
  if(!lg&&key!=='anpd-digital-1')return null
  const records=lg?exams.filter(([src,n,k])=>/^[ABCDE]$/.test(k)&&!(src===24&&n===88)):officialItems.filter(r=>/^[ABCDE]$/.test(r[2]))
  const totals=new Map()
  for(const row of records)for(const id of new Set(lg?row[3]:[row[3]]))totals.set(id,(totals.get(id)||0)+1)
  const top=[...totals].sort((a,b)=>b[1]-a[1]).slice(0,5)
  return {lg,records,top}
 }
 function frequency(){
  const data=ranking()
  if(!data)return '<p>Esta disciplina tem apenas treino autoral. Não há amostra de provas anteriores para calcular frequência.</p>'
  const {lg,records,top}=data
  return '<details><summary>Artigos mais presentes no acervo</summary><p>'+records.length+' itens objetivos disponíveis para treino. Um item pode citar mais de um artigo. A contagem descreve apenas este acervo. Os PDFs exigem internet.</p>'+top.map(([id,n],i)=>'<button class="ceArticle" onclick="especialistaCE.provas('+i+')">'+safe(lg?'Art. '+id:articleName(id))+' · '+n+' '+(n===1?'item':'itens')+'</button>').join('')+'</details>'
 }
 function provas(i){
  const id=ranking().top[i][0]
  if(key==='anpd-digital-1')return realBank(id)
  show(3,btn('Voltar ao treino','page(3)')+'<h1>LGPD · Art. '+safe(id)+'</h1><p>Consulte o PDF oficial. Itens anulados ou em revisão podem aparecer como referência e não entram na frequência.</p><div id="pastList">'+examLinks(id)+'</div>')
 }
 function panel(){
  const focus=choose(),groups=pending(),counts=patterns.map(()=>0)
  bank.forEach(([k,q],id)=>{if(valid(id))counts[classify(q)]++})
  const stats=analistaANPD.analyze(d)
  const intro=focus<0?'Comece com um bloco misto.':('Prioridade sugerida · '+patterns[focus][0]+' ('+groups[focus].length+' pendentes).')
  return '<section class="cePanel" aria-label="Especialista Cebraspe"><h2>Especialista Cebraspe</h2><p>'+intro+' '+stats.advice+'</p><p><small>Treino autoral de certo ou errado. A classificação usa palavras do enunciado e pode ser imprecisa. Pendências incluem erros e itens em branco.</small></p>'+
   '<div class="actions">'+btn('Treino recomendado','especialistaCE.recommend()','primary')+btn('Treino misto · 10 itens','especialistaCE.training(-1,10)')+'</div>'+
   '<details><summary>Treinar por tipo de enunciado</summary><p>Até cinco itens por bloco. Justifique sua marcação antes de conferir a resposta.</p>'+patterns.map(([title],i)=>counts[i]?'<button class="ceArticle" onclick="especialistaCE.training('+i+')">'+title+' · '+counts[i]+' no banco · '+groups[i].length+' pendentes</button>':'').join('')+'</details>'+frequency()+'</section>'
 }
 return {panel,feedback,training,provas,choose,recommend:()=>training(choose())}
})()
