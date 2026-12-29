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
 function choose(fresh=false){
  const used=coordenadorANPD.seen(d)
  const groups=pending().map(g=>g.filter(id=>!fresh||!used.has(id)))
  return groups.some(g=>g.length)?groups.findIndex(g=>g.length===Math.max(...groups.map(x=>x.length))):-1
 }
 function training(mode=-1,size=5,auto=false){
  if(d.run)return quiz()
  const pool=bank.map((_,i)=>i).filter(i=>valid(i)&&(mode<0||classify(bank[i][1])===mode))
  const rank=armadilhasCE.priority()
  const shift=d.history.length%Math.max(1,pool.length)
  const ids=auto?coordenadorANPD.select(pool,size,shift):pool.slice(shift).concat(pool.slice(0,shift)).sort((a,b)=>rank(b)-rank(a)).slice(0,size)
  if(!ids.length){page(3);alert('Não há novos itens para hoje. Você pode refazer um treino manual.');return}
  d.run={ids,j:0,total:0}
  save();quiz()
 }
 function feedback(id){
  const [title,,tip]=patterns[classify(bank[id][1])]
  return armadilhasCE.feedback(id)+'<div class="ceTip"><b>Leitura do item · '+title+'</b><p>'+tip+'</p></div>'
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
  const focus=choose(true),groups=pending(),counts=patterns.map(()=>0)
  bank.forEach(([k,q],id)=>{if(valid(id))counts[classify(q)]++})
  const stats=analistaANPD.analyze(d)
  const intro=focus<0?'Comece com um bloco misto.':('Prioridade sugerida · '+patterns[focus][0]+' ('+groups[focus].length+' pendentes).')
  const oficial=typeof oficiais106!=='undefined'?oficiais106.entry(key==='anpd-digital-1'?'Direito Digital':key==='anpd-1'?'LGPD':undefined):''
  return '<section class="cePanel" aria-label="Especialista Cebraspe"><h2>Especialista Cebraspe</h2><p>'+intro+' '+stats.advice+'</p>'+oficial+'<p><small>Treino autoral de certo ou errado. A classificação usa palavras do enunciado e pode ser imprecisa. Pendências incluem erros e itens em branco.</small></p>'+
   '<div class="actions">'+btn('Treino recomendado','especialistaCE.recommend()','primary')+btn('Treino misto · 10 itens','especialistaCE.training(-1,10)')+'</div>'+
   '<details><summary>Treinar por tipo de enunciado</summary><p>Até cinco itens por bloco. Justifique sua marcação antes de conferir a resposta.</p>'+patterns.map(([title],i)=>counts[i]?'<button class="ceArticle" onclick="especialistaCE.training('+i+')">'+title+' · '+counts[i]+' no banco · '+groups[i].length+' pendentes</button>':'').join('')+'</details>'+frequency()+'</section>'
 }
 return {pool:()=>bank.map((_,i)=>i).filter(valid),panel,feedback,training,provas,choose,recommend:()=>training(choose(true),5,true)}
})()

// Treino de leitura sobre o banco autoral existente. A primeira opção é a pista comentada.
const armadilhasCE=(()=>{
 const sets=[
 [
 [0,'em papel','Fichas','dados pessoais','O suporte é o detalhe em discussão. Compare com o item que limita a lei ao meio digital.'],
 [1,'indireta','identificação','dado pessoal','Teste se o vínculo com a pessoa depende de identificação direta.'],
 [4,'integra','encarregado','controlador','A função de interlocução foi confundida com a categoria de agente de tratamento.'],
 [5,'sem alterar','Consultar','um cliente','Não confunda tratamento com modificação do registro.'],
 [8,'tabela de correspondência acessível','Trocar nomes','matrículas','A tabela permite refazer o vínculo. Trocar o identificador não resolve a questão da reversibilidade.'],
 [10,'exclusivamente','LGPD','tratamento','O advérbio exclui os registros físicos. Teste a frase com uma ficha em papel.'],
 [11,'se permitir identificar','endereço IP','pessoa natural','A condição evita generalizar para todo endereço IP.'],
 [14,'mesmo sem','coleta','armazenamento','A coleta já é uma operação. Guardar depois é outra etapa.']
 ],
 [
 [0,'basta','sede','lei','O enunciado transforma a sede em critério suficiente. Confira os critérios de acesso no Brasil.'],
 [2,'elimina','orientação familiar','fornecedor','O verbo troca a coexistência de deveres pela exclusão de um deles.'],
 [3,'compatível','autonomia progressiva','proteção integral','Confira se os dois princípios realmente se excluem.'],
 [5,'só nasce após','dever preventivo','primeira denúncia','O item transforma prevenção em reação à denúncia.'],
 [7,'e sistemas','gestão','funcionalidades','Observe o segundo elemento da enumeração. Ele também integra a análise.'],
 [8,'mera','autodeclaração','art. 9º','A questão é a suficiência da declaração isolada.'],
 [11,'também','atribui','terminais','A palavra amplia o conjunto de responsáveis. Confira quem o artigo inclui.'],
 [14,'exonera','loja','demais agentes','O item presume que o cumprimento de um dever libera todos os outros agentes.']
 ],
 [
 [0,'somente','Marco Civil','relações','O termo exclui as demais relações abrangidas pelo Marco Civil.'],
 [1,'incompatível','livre iniciativa','defesa do consumidor','A questão cria uma oposição entre fundamentos que podem coexistir.'],
 [3,'de todos','Promover','objetivo legal','Uma expressão ampla pode reproduzir o objetivo legal. Evite marcar errado só por causa dela.'],
 [4,'equivalentes','registros de conexão','acesso a aplicações','Compare o que cada registro documenta antes de equipará-los.'],
 [6,'inclusive','pedido','registros','O termo estende a exclusão aos registros sujeitos a guarda obrigatória.'],
 [10,'não afasta automaticamente','sede estrangeira','lei brasileira','Observe a negação e a ressalva. A sede por si só não encerra a análise.'],
 [12,'Seis meses','prazo comum','art. 13','O prazo de acesso a aplicações foi transportado para a guarda de registros de conexão.'],
 [13,'vedada','provisão de conexão','registros','Verifique a proibição na perspectiva de quem fornece a conexão.']
 ]]
 const rows=()=>sets[memoriaANPD.current()]
 const find=id=>rows().find(row=>row[0]===id)
 const priority=coordenadorANPD.priority
 function panel(){
  const n=rows().filter(([id])=>d.errors.includes(id)).length
  return '<section class="memoryPanel traps80"><h2>Especialista em Armadilhas Cebraspe</h2><p>Escolha o trecho decisivo e julgue o item. Só o julgamento vale pontos.</p><small>8 itens autorais comentados · '+n+' pendentes nesta disciplina</small>'+btn(d.run?'Retomar treino aberto':'Treinar armadilhas','armadilhasCE.start()','primary')+'</section>'
 }
 function start(){
  if(d.run)return quiz()
  const ids=rows().map(r=>r[0])
  const shift=(d.trapOffset80||0)%ids.length
  const fresh=coordenadorANPD.select(ids,4,shift)
  if(!fresh.length&&!confirm('Você já respondeu a todos os itens de armadilhas hoje. Deseja repetir quatro itens manualmente?'))return
  d.run={ids:fresh.length?fresh:ids.slice(shift,shift+4),j:0,total:0,trap80:true}
  d.trapOffset80=(shift+4)%ids.length
  save();quiz()
 }
 function prompt(r){
  if(r.trap80!==true)return ''
  const row=find(r.ids[r.j])
  if(!row)return ''
  const offset=(row[0]+r.j)%3
  return '<fieldset class="trapChoice"><legend>Qual trecho decide o julgamento?</legend>'+[0,1,2].map(i=>{
   const n=(i+offset)%3
   return '<button type="button" aria-pressed="'+(r.pick80===n)+'" onclick="armadilhasCE.pick('+n+')">'+safe(row[n+1])+'</button>'
  }).join('')+'</fieldset>'
 }
 function pick(n){
  if(!d.run?.trap80||d.run.a)return
  d.run.pick80=n
  save()
  document.querySelectorAll('.trapChoice button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===find(d.run.ids[d.run.j])[n+1])))
 }
 function feedback(id){
  const row=find(id)
  if(!row)return ''
  const q=bank[id][1],i=q.indexOf(row[1])
  if(i<0)return ''
  const status=d.run?.trap80&&d.run.ids[d.run.j]===id&&d.run.pick80!==undefined?(d.run.pick80===0?'Você identificou a pista. ':'Compare sua leitura com a pista sugerida. '):''
  return '<div class="trapResult"><b>'+status+'Trecho decisivo</b><p>'+safe(q.slice(0,i))+'<mark>'+safe(row[1])+'</mark>'+safe(q.slice(i+row[1].length))+'</p><p>'+safe(row[4])+'</p></div>'
 }
 const valid=x=>(x.trapOffset80===undefined||[0,4].includes(x.trapOffset80))&&(!x.run||x.run.trap80===undefined||x.run.trap80===true&&Array.isArray(x.run.ids)&&x.run.ids.every(id=>find(id))&&[undefined,0,1,2].includes(x.run.pick80))
 return {panel,start,prompt,pick,feedback,valid,priority,rows}
})()
