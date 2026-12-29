;(()=>{
 const route='#portugues',title=document.title
 const tabs=[...document.querySelectorAll('.subjects button')]
 function select(i){
  tabs.forEach((b,j)=>{
   b.classList.toggle('primary',i===j)
   if(i===j)b.setAttribute('aria-current','page')
   else b.removeAttribute('aria-current')
  })
 }
 function leave(){
  document.title=title
  select(0)
  tabs[0].onclick=()=>page(0)
  page(0)
 }
 window.sairPT=()=>{
  window.history.replaceState(null,'',location.pathname+location.search)
  leave()
 }
 window.abrirPT=(kind,id)=>openArea(4,route,cursoPT,'Português',kind,id)
 window.abrirCF=(kind,id)=>openArea(6,'#direito-constitucional',cursoCF,'Direito Constitucional',kind,id)
 window.abrirET=(kind,id)=>openArea(5,'#etica',cursoET,'Ética Pública',kind,id)
 window.abrirRG=(kind,id)=>openArea(7,'#regulacao',cursoRG,'Regulação',kind,id)
  window.abrirPB=(kind,id)=>openArea(8,'#protecao-dados',cursoPB,'Proteção de Dados',kind,id)
 function openArea(index,route,course,name,kind='home',id){
  if(key!=='anpd-1')return location.assign('./'+route)
  if(document.querySelector('.curso952'))cursoAdm.exit()
  if(location.hash!==route)window.history.pushState(null,'',route)
  silence()
  select(index)
  tabs[0].onclick=window.sairPT
  document.title=name+' · Aprovação ANPD'
  course.open(kind,id)
 }
 if(key==='anpd-1'){
  tabs[3].onclick=()=>{
   if(document.querySelector('.cursoPT'))sairPT()
   cursoAdm.enter()
  }
  function routeChange(){
   if(location.hash==='#protecao-dados')abrirPB()
   else if(location.hash==='#regulacao')abrirRG()
   else if(location.hash==='#direito-constitucional')abrirCF()
   else if(location.hash==='#etica')abrirET()
   else if(location.hash===route)abrirPT()
   else if(document.querySelector('.cursoPT'))leave()
  }
  window.addEventListener('hashchange',routeChange)
  if(location.hash===route||location.hash==='#etica'||location.hash==='#direito-constitucional'||location.hash==='#regulacao'||location.hash==='#protecao-dados')window.addEventListener('load',routeChange,{once:true})
 }
 const notes=[
  ['E','Critério de pertencimento','O texto atribui a identificação ao próprio grupo. A imposição estatal inverteria essa premissa.'],
  ['C','Posição dos autores','A avaliação positiva da autodefinição revela adesão à ideia. Observe a escolha dos adjetivos.'],
  ['C','Mudança de definição','Compare os dois critérios descritos no início. O segundo amplia a caracterização antes restrita pelo vínculo territorial.'],
  ['E','Alcance da inferência','Transmitir uma tradição não exclui mudanças. O último trecho também menciona inovação.'],
  ['C','Compatibilidade entre premissas','Um filtro externo obrigatório de permanência afasta grupos que se identificam pela trajetória comum.'],
  ['C','Referente do possessivo','Substitua o possessivo pelo termo retomado. É a regulamentação que sofre a alteração descrita.'],
  ['E','Antecedente do relativo','São os grupos que usam os territórios. A proximidade de outro substantivo não o torna antecedente.'],
  ['E','Conexão entre parágrafos','O segundo parágrafo desenvolve a razão do critério apresentado. Inserir uma oposição altera a relação.'],
  ['E','Valor do conector','O trecho introduz uma justificativa. Uma conjunção conclusiva inverteria a direção do raciocínio.'],
  ['C','Retomada de uma ideia','O demonstrativo resume a premissa anterior sobre quem pode definir a identidade do grupo.']
 ]
 window.provasPT=()=>{
  const base='https://cdn.cebraspe.org.br/concursos/cnmp_23/arquivos/'
  const root=cursoPT.officialScreen()
  root.insertAdjacentHTML('beforeend','<button>Voltar a Português</button><p>Itens oficiais 1 a 10 · Caderno CB1, página 1. Leia o texto e os enunciados no PDF. Julgue cada item antes de abrir o comentário autoral. Esta consulta não altera o saldo.</p><a target="_blank" rel="noopener" href="'+base+'814_CNMP_CB1_01.PDF">Abrir prova oficial em outra aba · requer internet</a>'+notes.map(([key,topic,note],i)=>'<details><summary>Item '+(i+1)+' · '+topic+'</summary><p><b>'+(key==='C'?'Certo':'Errado')+'</b> · '+note+'</p></details>').join('')+'<a target="_blank" rel="noopener" href="'+base+'GAB_DEFINITIVO_814_CNMP_CB1_01.PDF">Conferir gabarito definitivo</a>')
  root.querySelector('button').onclick=()=>abrirPT()
  root.querySelector('button').focus()
 }
})()
