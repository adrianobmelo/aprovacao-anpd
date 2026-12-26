;(()=>{
 const button=document.createElement('button')
 button.type='button'
 button.textContent='Sobre'
 button.id='sobreBtn'
 button.setAttribute('aria-haspopup','dialog')
 button.setAttribute('aria-controls','sobreApp')
 document.querySelector('.system').append(button)
 const dialog=document.createElement('dialog')
 dialog.id='sobreApp'
 dialog.setAttribute('aria-labelledby','sobreTitulo')
 document.body.append(dialog)
 dialog.innerHTML=`
 <div class="sobreBar"><b>Sobre o aplicativo</b><button type="button" autofocus>Fechar</button></div>
 <div class="sobreBody">
  <div class="sobreMarca"><img src="./icon.png" width="54" height="54" alt=""><div>
   <h2 id="sobreTitulo">Aprovação ANPD</h2><small></small></div></div>
  <p>Um aplicativo independente para estudar para o concurso da ANPD, com foco na área de Direito. O edital organiza as aulas, os mapas, as questões e a prática de discursivas.</p>
  <h3>Como o app funciona</h3>
  <figure>
   <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="engTitulo engDesc" viewBox="0 0 340 298">
    <title id="engTitulo">Da publicação ao estudo no dispositivo</title>
    <desc id="engDesc">O GitHub Pages entrega o aplicativo ao navegador. No dispositivo, o service worker consulta o cache de arquivos e o aplicativo lê e grava o progresso no armazenamento local. A agenda usa os resultados para calcular revisões.</desc>
    <defs>
     <marker id="engSeta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#62dfcc"/></marker>
    </defs>
    <rect width="340" height="298" rx="16" fill="#102a43"/>
    <rect x="72" y="13" width="196" height="40" rx="10" fill="#244860"/>
    <g stroke="#a6f3e5" fill="none" stroke-width="1.7" stroke-linecap="round">
     <path d="M101 40h-8a5 5 0 0 1 0-10 8 8 0 0 1 15-1 6 6 0 0 1 0 11h-7"/>
     <path d="M102 29v8m-3-3 3 3 3-3"/>
    </g>
    <rect x="10" y="83" width="320" height="204" rx="14" stroke="#5d8299" stroke-dasharray="4 4" fill="#14354d"/>
    <g stroke="#62dfcc" stroke-width="2" fill="none" marker-end="url(#engSeta)">
     <path d="M170 53v58"/>
     <g marker-start="url(#engSeta)"><path d="M118 168v15H89v18"/><path d="M222 168v15h29v18"/></g>
    </g>
    <rect x="53" y="114" width="234" height="51" rx="10" fill="#c5f7ed"/>
    <g fill="#244860"><rect x="21" y="204" width="136" height="70" rx="10"/><rect x="183" y="204" width="136" height="70" rx="10"/></g>
    <g font-family="system-ui,sans-serif" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">
     <text x="184" y="38">GitHub Pages</text>
     <text x="170" y="135" fill="#103c45">App no navegador</text>
     <text x="89" y="225">Cache offline</text><text x="251" y="225">Dados locais</text>
     <g font-size="12" font-weight="500" fill="#def3fc">
      <text x="179" y="72" text-anchor="start">Atualizações</text>
      <text x="22" y="101" text-anchor="start" fill="#90ebdc">NO DISPOSITIVO</text>
      <text x="170" y="152" fill="#103c45">Aulas · Treinos · Revisões</text>
      <text x="89" y="245">Telas, textos</text><text x="89" y="261">e questões</text>
      <text x="251" y="245">Notas, respostas</text><text x="251" y="261">e progresso</text>
     </g>
    </g>
   </svg>
   <figcaption>A conexão traz novas versões. Durante o estudo, o navegador consulta os arquivos e os dados salvos no aparelho.</figcaption>
  </figure>
  <h3>Por dentro do aplicativo</h3>
  <p>O HTML organiza as telas, o CSS adapta a leitura ao celular, ao iPad e ao computador, e o JavaScript executa os treinos e calcula as revisões. O GitHub Pages publica esses arquivos como um aplicativo web instalável (PWA).</p>
  <h3>Como os agentes trabalham juntos</h3>
  <p>Os agentes são módulos de software que trabalham no navegador. Cada um entra em ação quando você usa um recurso. Eles compartilham registros de estudo e regras de cálculo. Os perfis que orientam o desenvolvimento do app ficam no repositório e não executam tarefas em segundo plano no aparelho.</p>
  <details open><summary>Do plano à próxima revisão</summary>
   <ol>
    <li><b>Mentor Estratégico.</b> Você informa os minutos disponíveis. O Mentor combina esse tempo com as revisões pendentes e o desempenho para sugerir blocos de estudo. Você escolhe qual iniciar.</li>
    <li><b>Especialista Cebraspe e Armadilhas.</b> Organizam treinos de julgamento e destacam expressões que mudam o sentido do enunciado. Os itens autorais ficam identificados separadamente das provas oficiais.</li>
    <li><b>Coordenador.</b> Nos treinos autorais integrados, registra a tentativa, atualiza os erros e controla a repetição no dia. Em simulados com folha temporária, as respostas chegam ao histórico no encerramento.</li>
    <li><b>Memória.</b> Calcula quando você deve retomar o conteúdo. Direito Administrativo mantém registros por unidade do edital e usa o mesmo cálculo de intervalos.</li>
    <li><b>Analista de Desempenho.</b> Lê o histórico para mostrar acertos, erros e saldo. Na próxima consulta ao plano, o Mentor considera o desempenho registrado.</li>
   </ol>
  </details>
  <details><summary>Quem ajuda na leitura e na escrita?</summary>
   <p>O <b>Auditor Jurídico</b> apresenta fontes e alertas da conferência dos textos incluídos no app. Consulte a publicação oficial para confirmar se houve alterações posteriores.</p>
   <p>O <b>Corretor de Discursivas</b> organiza critérios e versões na oficina de escrita. Você compara a resposta com o roteiro e decide o que reescrever. Em Direito Administrativo, a discursiva tem um roteiro de autocorreção.</p>
  </details>
  <details><summary>Como uma resposta vira revisão?</summary>
   <p>Nos exercícios com revisão programada, o app usa o histórico do item e a dificuldade de lembrá-lo para calcular a próxima data com o algoritmo FSRS-5. Em Direito Administrativo, por exemplo, um erro na revisão agenda outra tentativa em dez minutos.</p>
   <p>O Tutor usa um método de comparação de palavras chamado TF-IDF para encontrar conteúdos semelhantes à sua busca no próprio aparelho.</p>
  </details>
  <details><summary>O que funciona sem internet?</summary>
   <p>Depois que o aplicativo carrega e salva os arquivos, um componente chamado <i>service worker</i> recupera as telas, aulas e exercícios do cache. Para abrir fontes externas, como leis e cadernos de prova, ou receber atualizações, conecte-se à internet.</p>
  </details>
  <details><summary>Como proteger meu progresso?</summary>
   <p>O navegador salva seu progresso neste aparelho usando o armazenamento local (<code>localStorage</code>). Limpar os dados do site pode apagar seus registros.</p>
   <p>Antes de trocar de aparelho, abra o Mentor na tela inicial da LGPD e use <b>Backup</b>. Guarde o arquivo em uma pasta privada. No outro aparelho, use <b>Sincronizar</b> para comparar e escolher os registros a importar. A transferência é manual.</p>
  </details>
  <p class="sobreNota">© 2026 Adriano Barbosa de Melo</p>
  <p class="sobreNota">Projeto independente, sem vínculo oficial com a ANPD ou o Cebraspe. Consulte o edital e as fontes oficiais para confirmar as regras da prova.</p>
 </div>`
 const version=document.querySelector('#installInfo').textContent.match(/\d+\.\d+(?:\.\d+)?/)
 dialog.querySelector('small').textContent=version?'Versão '+version[0]:'Aplicativo de estudos'
 button.onclick=()=>{dialog.showModal();dialog.scrollTop=0}
 dialog.querySelector('button').onclick=()=>dialog.close()
})()
