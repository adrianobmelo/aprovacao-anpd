const trilhas87=(()=>{
 const urls=["leis/l9784.htm","leis/l8112cons.htm","_ato2019-2022/2019/lei/l13848.htm","constituicao/constituicao.htm","_ato2015-2018/2018/lei/l13709.htm","_ato2011-2014/2011/lei/l12527.htm","_ato2011-2014/2013/lei/l12813.htm","_ato2011-2014/2014/lei/l12965.htm"].map(x=>'https://www.planalto.gov.br/ccivil_03/'+x)
 const content=[
 ['pt','Concordância e coesão','Português 4.1 e 5.5 • exemplo autoral',null,'Os relatórios da agência indicam falhas. Eles serão revistos.','Identifique o núcleo do sujeito antes de olhar o termo mais próximo do verbo. O pronome retoma relatórios.','Trocar “indicam” por “indica” preserva a correção.',false,'O núcleo relatórios está no plural. Agência apenas especifica a origem.'],
 ['et','Conflito de interesses','Lei 12.813 • arts. 4º, 5º e 10',6,'Um agente usa informação privilegiada em benefício de uma empresa. Não há prejuízo comprovado ao erário.','Separe o risco de conflito dos requisitos de uma eventual sanção. Compare a vantagem privada e a imparcialidade exigida.','A falta de dano patrimonial basta para afastar o conflito.',false,'O art. 4º, § 2º, dispensa dano ao patrimônio e recebimento de vantagem.'],
 ['rg','Impacto regulatório','Lei 13.848 • arts. 6º e 9º',2,'Uma agência discute uma obrigação para todo o setor regulado.','Distinga a análise de efeitos da abertura de espaço para manifestações sociais. Confira as hipóteses regulamentares de dispensa.','A análise de impacto e a consulta pública têm funções diferentes.',true,'A primeira avalia efeitos. A segunda permite o envio de críticas e sugestões.'],
 ['ab','Limites da delegação','Lei 9.784 • arts. 11 a 15',0,'Um diretor quer transferir a outro órgão a decisão de um recurso.','Antes de examinar conveniência ou hierarquia, procure as vedações expressas.','A conveniência técnica permite delegar a decisão desse recurso.',false,'O art. 13, II, impede a delegação da decisão de recursos administrativos.'],
 ['pb','Acesso e proteção de dados','Lei 12.527 • arts. 7º e 31',5,'Um documento público traz também trechos restritos.','Compare a transparência da parcela pública com as condições de acesso à parcela protegida. Retome os arts. 23 a 32 da LGPD.','É possível fornecer cópia com a parte sigilosa ocultada.',true,'O art. 7º, § 2º, protege o acesso à parte disponível do documento.'],
 ['cf','Direito fundamental aos dados','Constituição • arts. 5º, LXXIX, e 22, XXX',3,'Uma proposta trata proteção de dados como competência legislativa concorrente.','Separe o direito assegurado a cada pessoa da competência para editar a legislação nacional.','A Constituição atribui à União competência privativa para legislar sobre proteção e tratamento de dados pessoais.',true,'A EC 115 acrescentou o inciso XXX ao art. 22.'],
 ['ae','Retirada de atos','Lei 9.784 • arts. 53 a 55',0,'A Administração encontra um defeito sanável em decisão administrativa.','Examine legalidade, interesse público e prejuízo a terceiros. Diferencie a correção do vício da retirada por mérito.','Qualquer vício obriga a revogar o ato.',false,'A revogação diz respeito ao mérito. Vício sanável pode admitir convalidação nas condições do art. 55.']
 ]
 etapasANPD.push(({box,syllabus83,previous})=>{
  const root=document.createElement('details')
  root.id='trilhas87'
  root.open=!!previous.querySelector('#trilhas87')?.open
  root.innerHTML='<summary>Sete disciplinas · aulas iniciais</summary><p>Leia a fonte, resolva o caso e confira o fundamento. Exercícios autorais de fixação, sem pontuação no histórico. Fontes externas exigem conexão.</p>'
  for(const [code,title,ref,law,story,idea,q,k,why] of content){
   const el=document.createElement('details')
   el.innerHTML='<summary>'+syllabus83.find(g=>g.code===code).title+' · '+title+'</summary>'+(law===null?'<b>'+ref+'</b>':'<a target="_blank" rel="noopener" href="'+urls[law]+'">Lei seca · '+ref+'</a>')+'<p>'+story+'</p><p>'+idea+'</p><strong>'+q+'</strong><p><button>Certo</button> <button>Errado</button></p><p role="status"></p>'
   el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{el.querySelector('[role=status]').textContent=((i===0)===k?'Acertou. ':'Revise. ')+(k?'Certo. ':'Errado. ')+why})
   root.append(el)
  }
  box.append(root)
 })
 return {content,urls}
})()
