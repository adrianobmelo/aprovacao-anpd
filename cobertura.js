// Consulta somente leitura. Não altera progresso, histórico ou backups.
const coberturaUI=(()=>{
 const source='https://cdn.cebraspe.org.br/concursos/ANPD_26/arquivos/FADDE4A9EB6170A9F36B0D8CB754C2BDA4DAC115D16022CF436ACE3E681DC242.html';
 const codes={'Português':'pt','Ética pública':'et','Regulação':'rg','Administrativo básico':'ab','Proteção de dados básica':'pb','Constitucional':'cf','Administrativo específico':'ae','LGPD':'lg','ECA Digital':'ec','Direito Digital':'dd'};
 function studyTopics(d,g){
  const id=(codes[d.name]||'')+g.id;
  const parts=typeof mapa84!=='undefined'?mapa84.parts[id]:null;
  return parts?.length?'<p>Roteiro de estudo existente · '+parts.map(esc).join(' · ')+'</p>':'<p>Roteiro detalhado ainda sem vínculo identificado.</p>';
 }
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function rows(data,filter='all',query=''){
  const q=query.trim().toLocaleLowerCase('pt-BR');
  return data.filter(d=>filter==='all'||d.name===filter).map(d=>{
   const groups=d.groups.filter(g=>!q||[d.name,g.title,g.id,...g.subs,...(typeof mapa84!=='undefined'?(mapa84.parts[(codes[d.name]||'')+g.id]||[]):[])].join(' ').toLocaleLowerCase('pt-BR').includes(q));
   if(!groups.length)return '';
   return '<section class="coverageSection"><h2>'+esc(d.name)+'</h2><p>'+esc(d.section)+' · '+esc(d.observed)+'</p><p>Referência no código: <code>'+esc(d.evidence)+'</code></p><p>Verificação sugerida · '+esc(d.gap)+'</p>'+
    groups.map(g=>'<details><summary>Item '+g.id+' · '+esc(g.title)+' <span class="coverageStatus">A conferir</span></summary><p>Subitens do edital: '+(g.subs.length?g.subs.map(esc).join(' · '):'Sem subitem numerado')+'</p>'+studyTopics(d,g)+'<p>O módulo indicado é uma referência para conferência. Conteúdo, vigência e questões ainda precisam ser validados por subitem.</p><a href="'+source+'" target="_blank" rel="noopener">Consultar edital oficial</a></details>').join('')+'</section>';
  }).join('')||'<p>Nenhum item encontrado.</p>';
 }
 function open(){
  show(0,'<section class="coverageView"><button type="button" id="coverageBack">Voltar ao início</button><h1 tabindex="-1">Matriz do edital</h1><p>Direito · Edital 1/ANPD/2026. Consulta em 27/12/2026.</p><p>As referências indicam módulos localizados. O estado A conferir sinaliza que a cobertura integral e a vigência ainda não foram certificadas.</p><p><a href="'+source+'" target="_blank" rel="noopener">Edital oficial</a> · <a href="./#edital83">Marcações de estudo existentes</a></p><label>Disciplina <select id="coverageFilter"><option value="all">Todas</option>'+coberturaDados.map(d=>'<option value="'+esc(d.name)+'">'+esc(d.name)+'</option>').join('')+'</select></label><label>Buscar item <input id="coverageQuery" type="search" placeholder="Disciplina, tema ou número"></label><p id="coverageCount" role="status"></p><div id="coverageRows"></div></section>');
  const root=document.querySelector('.coverageView'),filter=root.querySelector('select'),query=root.querySelector('input');
  function render(){
   const html=rows(coberturaDados,filter.value,query.value);
   root.querySelector('#coverageRows').innerHTML=html;
   root.querySelector('#coverageCount').textContent=root.querySelectorAll('.coverageSection').length+' disciplinas exibidas';
  }
  filter.addEventListener('change',render);query.addEventListener('input',render);
  root.querySelector('#coverageBack').addEventListener('click',()=>{page(0);document.querySelector('.coverageEntry button')?.focus()});
  render();root.querySelector('h1').focus();
 }
 return {open,rows,esc};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=coberturaUI;
function coverageButton(){return '<div class="coverageEntry"><button type="button" onclick="coberturaUI.open()">Matriz do edital</button></div>'}
