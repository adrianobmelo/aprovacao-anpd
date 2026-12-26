const etapasANPD=[]
const mapa84=(()=>{
 const parts={"pt4":["Referências e conectores","Tempo e modo verbal"],"pt5":["Classes gramaticais","Coordenação","Subordinação","Pontuação","Concordância","Regência","Crase","Pronomes átonos"],"pt6":["Sentido das palavras","Trocas lexicais","Ordem das orações","Gênero e formalidade"],"pt7":["Redação oficial","Função do expediente","Linguagem e destinatário","Formato documental"],"et1":["Valores e decisões públicas"],"et2":["Imparcialidade e limites da obediência"],"et3":["Interesses privados • Lei 12.813","Suspeição e impedimento • Lei 9.784"],"rg1":["Finalidades e instrumentos","Bens, assimetria e barreiras","Falhas de governo e desregulação"],"rg11":["Funções e estrutura","Autonomia e competência normativa"],"rg12":["Dados e IA na fiscalização","Riscos tecnológicos"],"ab1":["Regime da Administração","Princípios administrativos"],"ab2":["Requisitos e atributos dos atos","Extinção e correção de atos","Decadência"],"ab3":["Estatuto federal • Lei 8.112","Agentes na Constituição"],"ab4":["Espécies de poder","Abuso"],"ab5":["Conceito de regime","Princípios explícitos e implícitos"],"ab6":["Descentralização e desconcentração","Administração direta e indireta","Entidades administrativas"],"ab7":["Autocontrole","Judiciário","Legislativo","Improbidade • Lei 8.429"],"ab8":["Processo federal • Lei 9.784"],"ab9":["Exercício da competência","Avocação e delegação"],"ab11":["Mandato, investidura e quarentena"],"pb1":["Privacidade","Direito fundamental aos dados"],"pb2":["Alcance e exclusões","Categorias e anonimização","Princípios","Bases legais","Titulares","Agentes","Encarregado","Resolução 18/2024","Segurança e incidentes","Fluxos internacionais","Sanções e fiscalização","Setor público"],"pb3":["Proteção integral","Melhor interesse","Direitos infantojuvenis","Dados de menores","Serviços e acesso provável","Prevenção e riscos","Aferição etária","Controle parental","Jogos, anúncios e redes","Violência e remoção","Prestação de contas","Governança"],"pb4":["Execução do Marco Civil","Responsabilidade e STF","Denúncias e riscos sistêmicos"],"pb5":["Atribuições da ANPD","Regulação de plataformas e infância","Regimento"],"cf1":["Ciclos constitucionais"],"cf3":["Bases do poder constituinte","Originário e derivado","Revisão e reforma","Limites da revisão","Emendas","Ruptura revolucionária"],"cf4":["Sistemas de controle","Ação e omissão","Modelo nacional","ADPF","Desconstitucionalização"],"cf6":["Liberdades individuais e coletivas","Vida, expressão, privacidade e dados","Ponderação e proporcionalidade"],"cf7":["Administração na Constituição","Servidores"],"cf8":["Regras financeiras","Ordem econômica","Princípios econômicos"],"ae1":["Elementos e classificação","Ato versus fato","Espécies","Silêncio administrativo","Cassação","Anular ou revogar","Procedimento","Fato da administração","Formação e elementos","Validade, eficácia e execução","Simples, composto e complexo","Partes e vontades","Alcance dos destinatários","Vinculação e discricionariedade","Mérito","Inexistência","Nulidades","Nulo ou anulável","Vícios","Motivos determinantes","Extinção e convalidação"],"ae3":["Classificação dos agentes","Cargo, função e emprego","Ingresso e vacância","Esferas de responsabilidade"],"ae4":["Regime administrativo","Interesse público","Princípios","Precedentes sobre regime"],"ae7":["Regulamentação","Dever de atuação","Eficiência","Probidade","Contas","Abuso de poder","Precedentes sobre poderes"],"lg1":["Evolução brasileira","Fundamentos","Territorialidade","Exceções e regimes próprios","Anonimização e pseudônimos","Ciclo dos dados","Princípios"],"lg2":["Condições e limites","Dados sensíveis"],"lg3":["Exercício dos direitos","Acesso e confirmação","Decisão automatizada","Pedidos ao agente","Pedidos à ANPD"],"lg4":["Controladoria e operação","Encarregado","Resolução 18/2024","Irregularidade","Pequeno porte","Resolução 2/2022"],"lg5":["Responsabilização","Registro de operações","Relatório de impacto","Controles técnicos e administrativos","Proteção por padrão e concepção","Incidente","Avisos","Resolução 15/2024"],"lg6":["Hipóteses de transferência","Adequação","Cláusulas","Resolução 19/2024"],"lg7":["Poder público","Compartilhamento","Finalidade e publicidade"],"lg8":["Processo fiscalizatório","Prevenção","Infrações","Individualização da sanção"],"lg9":["Definição de incidente","Avaliação de risco","Destinatários","Prazo e conteúdo","Mitigação e resposta","Documentação e acompanhamento"],"ec1":["História nacional"],"ec2":["Proteção integral","Uso de tecnologia","Melhor interesse","Corresponsabilidade","Deveres dos fornecedores","Direitos fundamentais"],"ec3":["Desenvolvimento comportamental","Efeitos do design","Monitoramento e personalização"],"ec4":["Público infantil","Acesso provável","Classificação de riscos","Avaliação e mitigação","Proteção proporcional ao risco"],"ec5":["Estimativa","Inferência","Verificação","Credenciais","Autodeclaração","Minimização"],"ec7":["Exploração comercial"],"ec8":["Persuasão","Uso compulsivo","Manipulação"],"ec9":["Aliciamento","Abuso e exploração sexual","Assédio","Intimidação virtual","Exposição imprópria"],"dd1":["Sociedade informacional","Direito contemporâneo","Direito digital"],"dd2":["Princípios do Marco Civil","Usuários","Provedores","Conteúdo de terceiros","Casos especiais","Leitura constitucional","Riscos de plataformas","Reguladores e ANPD"],"dd4":["Personalidade","Danos e relações digitais","Consumo online"],"dd5":["Processo eletrônico"],"dd6":["Dados e riscos da IA","IA e infância"]}
 const links={"lg1":"3 4","lg2":"4 5","lg3":"6","lg4":"9 10","lg5":"9 11","lg6":"8","lg7":"7","lg8":"12","lg9":"11","lg10":"5","ec2":"3 4 12","ec3":"13","ec4":"4 20","ec5":"5 14 16","ec6":"6","ec7":"7 17","ec8":"13","ec9":"9 18 19","ec10":"13","dd1":"3","dd2":"3 4 5 6 7 8 9 10","dd3":"11 12 13 14 15 16 17 18 19","dd4":"20 21 22 23","dd5":"24","dd6":"25 26","pb2":"3 4 5 6 7 8 9 10 11 12","pb3":"3 4 5 6 7 8 9 10","pb4":"3 7 11","pb5":"13 14"}
 const shared=['et2 ab3 ae3','et3 ab8 ae6','ab2 ae1','ab4 ae7','ab5 ae4','ab7 ae2','rg10 rg11 ab11 ae5 pb5','cf6 pb1 lg1','ab10 lg7','pb2 lg1 lg2 lg3 lg4 lg5 lg6 lg7 lg8 lg9 lg10','pb3 ec2 ec4 ec5 ec6 ec7 ec8 ec9 ec10','pb4 dd2 dd3','dd6 ec10','lg8 ae8 ae9'].map(x=>x.split(' '))
 const subject=id=>({pb2:0,pb3:1,pb4:2,pb5:0}[id]??['lg','ec','dd'].indexOf(id.slice(0,2)))
 const lessons=id=>(links[id]||'').split(' ').filter(Boolean).map(Number)
 function mount({box,current,subjects,syllabus83,read,previous}){
  const groups=syllabus83,all=groups.flatMap(g=>g.items),data=current?read(subjects[0][1]):d
  const topics=all.flatMap(t=>parts[t.id]?parts[t.id].map((x,i)=>({id:t.id+'.'+(i+1),name:x,parent:t.id})): [{id:t.id,name:t.text,parent:t.id}])
  const root=document.createElement('details')
  root.id='mapa84'
  root.open=!!previous?.querySelector('#mapa84')?.open
  box.append(root)
  const saved=t=>t.id===t.parent?data?.coverage83?.[t.id]===true:data?.parts84?.[t.id]===true
  const missing=t=>!links[t.parent]&&!aulas93.catalog.has(t.parent)
  const name=id=>groups.find(g=>g.code===id.slice(0,2)).title+' '+id.slice(2)
  root.innerHTML='<summary></summary><p>Direito · edital de abertura, páginas 53–58. Os 231 subitens e os 26 tópicos sem subdivisão formam 257 unidades. As marcações gerais de 8.3 não preenchem os subitens.</p><p><a target="_blank" rel="noopener" href="https://cdn.cebraspe.org.br/concursos/ANPD_26/arquivos/377D9A2E4AD60C674546E6DD5AA50A1989AFE4FCADDB7868CEB38F4B39233F02.pdf#page=53">Conferir redação oficial</a> · Rótulos resumidos. Vínculos são pontos de partida, sem certificação de vigência ou cobertura integral.</p><p>54 aulas breves · 132 unidades. Abra a disciplina, consulte a fonte e responda à questão. Use os botões de cada unidade para registrar o estudo.</p><input type="search" placeholder="Ex. competência ou lg4.3" aria-label="Pesquisar no edital"><button aria-pressed="false">Só aulas breves</button><p role="status"></p><div class="parts84"></div>'
  const search=root.querySelector('input'),btn=root.querySelector('button'),out=root.querySelector('.parts84')
  const panel=document.createElement('section')
  panel.className='agenda95'
  root.insertBefore(panel,out)
  const refresh=()=>{
   const ids=[...administrativo95.catalog.keys()]
   const seen=ids.filter(id=>administrativo95.card(data,id))
   const due=seen.filter(id=>data.admin95[id].due<=Date.now()).sort((a,b)=>data.admin95[a].due-data.admin95[b].due)
   panel.innerHTML='<h3>Direito Administrativo</h3>'
   panel.append(seen.length+'/64 unidades praticadas · '+due.length+' para revisar. ')
   for(const [title,q] of [['Básico','ab'],['Específico','ae'],['Revisar próxima',due[0]]]){
    if(!q)continue
    const b=document.createElement('button')
    b.type='button';b.textContent=title
    b.onclick=()=>{
     search.value=q
     render()
     const target=out.querySelector('[data-unit="'+q+'"]')
     if(target){target.open=true;target.querySelector('summary').focus()}
    }
    panel.append(b)
   }
  }
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  function update(){
   root.querySelector('summary').textContent='Edital detalhado · '+topics.filter(saved).length+'/'+topics.length+' estudados'
  }
  function render(){
   update()
   refresh()
   out.replaceChildren()
   const q=norm(search.value.trim())
   let n=0
   for(const g of groups){
    const block=document.createElement('details')
    block.innerHTML='<summary>'+g.block+' · '+g.title+'</summary>'
    block.open=!!search.value
    for(const t of g.items){
     const id=t.id
     const rows=topics.filter(r=>r.parent===id&&(btn.getAttribute('aria-pressed')!=='true'||aulas93.catalog.has(id))&&(q==='ae'||q==='ab'?r.id.startsWith(q):administrativo95.catalog.has(q)?r.id===q:norm([r.id,r.name,t.text,g.title,aulas93.catalog.get(id)?.ref||''].join(' ')).includes(q)))
     if(!rows.length)continue
     n+=rows.length
     const refs=[...new Set(shared.filter(a=>a.includes(id)).flat())].filter(x=>x!==id)
     const s=subject(id),ids=lessons(id)
     block.insertAdjacentHTML('beforeend','<h4>'+t.text+'</h4>'+(refs.length?'<small>Revise junto com '+refs.map(name).join(' · ')+'</small>':'')+
      (ids.length?'<p>'+subjects[s][0]+' · '+ids.map(i=>'<a href="'+subjects[s][2]+'#aula84-'+i+'">Aula '+(i-2)+'</a>').join(' · ')+'</p>':''))
     if(aulas93.catalog.has(id))block.append(aulas93.build(id,parts[id]))
     for(const r of rows){
      const el=document.createElement('button')
      el.className='unit84'
      const draw=()=>{el.setAttribute('aria-pressed',String(saved(r)));el.textContent=(saved(r)?'✓ ':'○ ')+r.id.slice(2)+' · '+r.name}
      draw()
      el.disabled=!!current
      el.onclick=()=>{
       const k=r.id===id?'coverage83':'parts84',old=d[k]
       d[k]={...old,[r.id]:!saved(r)}
       if(!save()){d[k]=old;return}
       draw();update()
       if(k==='coverage83')box.querySelector('#edital83').dispatchEvent(new Event('refresh84'))
      }
      if(administrativo95.catalog.has(r.id))block.append(administrativo95.build(r,data,current,refresh))
      block.append(el)
     }
    }
    if(block.children.length>1)out.append(block)
   }
   root.querySelector('[role=status]').textContent=n+' unidades exibidas · '+topics.filter(missing).length+' sem vínculo. Aulas breves são introdutórias.'+(current?' Edite as marcações na LGPD.':'')
  }
  search.oninput=render
  btn.onclick=()=>{btn.setAttribute('aria-pressed',String(btn.getAttribute('aria-pressed')!=='true'));render()}
  root.addEventListener('toggle',()=>{if(root.open&&!out.children.length)render()})
  root.addEventListener('sync84',()=>{update();if(root.open)render()})
  update()
 }
 etapasANPD.push(mount)
 function go(){
  const m=location.hash.match(/^#aula84-(\d+)$/)
  if(m&&+m[1]>=3&&course[+m[1]-3]){window.history.replaceState(null,'',location.pathname+location.search);lesson(+m[1])}
 }
 window.addEventListener('hashchange',go)
 window.addEventListener('load',go)
 function administrativo(){
  if(key!=='anpd-1'){location.assign('./#direito-administrativo');return}
  if(!document.querySelector('#mapa84'))page(0)
  requestAnimationFrame(()=>{
   const root=document.querySelector('#mapa84')
   if(!root)return
   root.open=true
   root.querySelector('button').setAttribute('aria-pressed','false')
   const input=root.querySelector('input')
   input.value='Direito Administrativo'
   input.dispatchEvent(new Event('input'))
   const panel=root.querySelector('.agenda95')
   panel.tabIndex=-1
   panel.focus({preventScroll:true})
   panel.scrollIntoView({block:'start'})
  })
 }
 function openAdmin(){
  if(location.hash==='#direito-administrativo')administrativo()
 }
 window.addEventListener('pageshow',openAdmin)
 window.addEventListener('hashchange',openAdmin)
 return {parts,lessons,subject,administrativo}
})()
