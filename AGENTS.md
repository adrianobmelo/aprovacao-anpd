# Aprovação ANPD • aplicativo web

A fonte oficial é https://github.com/adrianobmelo/aprovacao-anpd, branch main.
O repositório adrianobmelo/ANPD é uma ferramenta de linha de comando separada.
Nunca use a branch app/anpd-v4 desse outro projeto, arquivos de conversas, HTML exportado ou ZIP como ponto de partida para atualizar o aplicativo.

## Antes de editar

1. Confira o proprietário, o nome e o endereço de origin. Atualize origin/main e registre o SHA atual. Sem acesso local, leia main pelo GitHub e crie a branch a partir do SHA verificado.
2. Leia index.html, sw.js e o manifesto nessa revisão. Confira a versão da tela inicial e do rodapé. Pare se houver divergência ou se a origem não puder ser conferida.
3. Trabalhe em branch própria baseada na main atual. Se a base avançar, integre a nova main e repita os testes.
4. Use a versão atual como fonte. O piso histórico 5.0 serve apenas para testes. Não reinicie a numeração. Porte mudanças de outras fontes isoladamente após comparar as funcionalidades.

## Revisão obrigatória de UX

Antes de alterar telas, conteúdo exibido, navegação, estilos ou funcionamento offline, acione o especialista ux-anpd definido em .github/agents/ux-anpd.agent.md. Solicite primeiro a avaliação da proposta. Identifique o obstáculo, a jornada e os critérios de aceitação antes de implementar. Após a implementação, peça ao especialista uma segunda revisão da diferença e dos testes. Se não houver execução independente de agentes, siga o perfil diretamente e declare no parecer quem fez a revisão. Nunca atribua a outro agente uma análise que ele não realizou.

1. Faça commit das mudanças e execute node scripts/revisao-ux.cjs origin/main HEAD. Se houver arquivos de interface, use o valor de revisao impresso para vincular o parecer a essa diferença.
2. Execute scripts/teste-app.cjs com o servidor local descrito no README. Corrija bloqueios de navegação, acessibilidade, persistência e perda de dados. Repita a avaliação após cada mudança de interface.
3. Registre a avaliação em .github/revisao-ux.json e faça commit. Inclua perfil igual a ux-anpd, revisao, obstaculo, proposta, jornada, evidencias, limitacoes, bloqueios como lista e parecer. Descreva a análise antes e depois, autor da revisão, plataformas testadas e testes físicos pendentes. Use aprovado somente após revisar e resolver todos os bloqueios. Não preencha o parecer automaticamente com um modelo.
4. Rode node scripts/validar.cjs origin/main HEAD. Inclua no PR o resultado e um resumo das evidências. Só integre após sucesso de Integridade ANPD e Aplicativo ANPD no mesmo commit. Se a base ou a interface mudar, confira novamente a diferença e repita os testes.

A validação confere o registro e a diferença. A análise de usabilidade cabe ao revisor. Mudanças exclusivas em documentação e ferramentas internas dispensam o parecer quando não afetam o aplicativo.

## Antes de integrar

- Preserve a chave anpd-1, os identificadores, a ordem dos itens e os backups. Para mudanças de esquema, escreva e teste uma migração com dados fictícios. Nunca publique progresso pessoal.
- Ao mudar a interface, atualize os dois marcadores de versão. Renove o identificador do cache em sw.js quando alterar arquivos offline. Inclua tudo na mesma entrega.
- Execute node scripts/validar.cjs origin/main HEAD após o commit. No GitHub, confira o resultado de integridade. Nunca desative o teste para passar uma regressão.
- Revise a diferença completa e teste biblioteca, mapas, questões, discursiva, importação e modo offline. Informe testes não executados.
- Use pull request para mudanças do aplicativo. Evite push direto e nunca force atualizações. Confira o SHA da base antes da integração.
- Consulte README.md para recuperação e limites dos testes.

## Coordenação obrigatória antes de cada recurso

Consulte este catálogo e os perfis em .github/agents. Registre no PR o fluxo já existente, a lacuna, o módulo responsável e o teste de não duplicação. Reutilize a implementação existente. Atualize a tabela ao mudar responsabilidades.

| Responsável | Escopo |
| --- | --- |
| simulados.js | Seleção adaptativa, folha temporária, prazo e relatórios. Somente o coordenador lança as respostas no encerramento. |
| mentor.js | Plano diário, orçamento, retomada e prioridade entre blocos |
| coordenador.js | Tentativa autoral, histórico, erros, seleção sem repetição diária por disciplina |
| cebraspe.js | Treinos e pistas de armadilhas, separados do acervo oficial |
| oficiais106.js | 219 itens oficiais Cebraspe comentados por disciplina (ECA Digital com lacuna registrada, 0 oficiais); consulta em memória, sem enunciado copiado e sem gravar no histórico/coordenador |
| memoria.js | Um cartão por artigo ou item misto e prazos de recuperação |
| auditor-juridico.js | Fontes, vigência, alertas e comparação histórica |
| analista.js | Leitura estatística do histórico |
| corretor.js | Rubrica, arquivo de versões e prioridade de reescrita |
| ux.css e páginas | Apresentação e interação acessível no iPad |

Nenhum novo treino deve gravar em paralelo no histórico ou reagendar por conta própria. Mantenha a revisão programada e a repetição manual. Teste duplo toque, retomada, mudança de dia, isolamento entre disciplinas e cópia antiga. O código do app é local. Os perfis de desenvolvimento não são agentes executados em segundo plano.


## Coordenação multiagente durante o desenvolvimento

Esta seção vale para mudanças no repositório, não para a execução offline do aplicativo. O agente principal da sessão coordena, implementa e integra; os perfis em `.github/agents/` são a fonte única de especialidades. Não instale agentes duplicados, serviços de IA, chaves, APIs externas pagas ou automações em segundo plano.

### Seleção de especialistas (sob demanda)

| Escopo da mudança | Perfil existente para consultar |
| --- | --- |
| Estratégia de estudo, priorização e integração dos especialistas | mentor-estrategico |
| Interface, navegação, acessibilidade, iPad, offline, padrão visual, componentes compartilhados e comparação independente das telas | ux-anpd |
| Lei, fontes, vigência e fundamentação | auditor-juridico |
| Acervo, gabaritos, critérios de prova e pistas didáticas em itens autorais | especialista-cebraspe |
| Revisões, intervalos e retenção | especialista-memorizacao |
| Histórico, saldo, confiança e métricas | analista-desempenho |
| Discursivas e rubricas | corretor-discursivas |

### Revisão visual entre disciplinas

O ux-anpd é a única instância de revisão visual: concentra jornada, padrão visual e componentes compartilhados e a comparação independente das telas, e o parecer de CI mantém o perfil ux-anpd.

1. Antes de alterar a interface, ux-anpd avalia a jornada e especifica os componentes compartilhados com Direito Administrativo. Registre diferenças justificadas por conteúdo ou acessibilidade.
2. Para a revisão final, peça ao ux-anpd, em instância distinta de quem implementou e sem editar o candidato, que compare capturas do Chrome da referência e das áreas alteradas. Use dados fictícios nos temas claro e escuro, em janela dividida (320 e 507 px) e nas dimensões de iPad (768 × 1024 e 820 × 1180, também em paisagem). Confira texto ampliado, foco e alvos de 44 × 44 px.
3. Registre no PR, separadamente por etapa, os pareceres de jornada e componentes e o de comparação visual final, com evidências, SHAs e limitações. Sem capturas, declare a comparação pendente. Corrija regressões e repita a revisão afetada antes da integração. Identifique o navegador e diferencie emulação de teste físico.

### Bloqueio automatizado de revisões UX, UI e QA Visual

Em PRs que alteram interface, `Integridade ANPD` executa `scripts/validar-revisoes.cjs`. Exige `.github/revisoes-interface.json` vinculado aos SHAs base e candidato e ao fingerprint calculado da interface. O registro inclui pareceres separados de `ux-anpd`, `ui-anpd` e `qa-visual`, evidências, limitações, bloqueios vazios e revisores declarados distintos. Mudanças sem interface dispensam o registro. O gate valida consistência e presença, mas não autentica a identidade ou independência dos revisores. O coordenador confere no PR que cada instância realmente executou a função e revisou o candidato indicado. O status obrigatório já protegido continua sendo `integridade`.

### Protocolo de sessão

1. Confirme a origem e o SHA da main, escopo, fluxo existente, lacuna, módulo responsável, riscos e critérios de aceitação. Abra branch da tarefa; nunca edite a main diretamente.
2. Confira se a sessão oferece execução real de agentes separados. Use o mecanismo nativo de delegação disponível: quando não carregar um perfil por nome, instrua a instância separada a ler o arquivo do perfil antes de atuar. Um personagem interpretado pelo agente principal não é um agente independente. Se não houver mecanismo de delegação, registre a indisponibilidade; a implementação e os testes locais podem prosseguir, mas a revisão independente fica pendente e o PR não deve ser integrado.
3. Antes de implementar, consulte somente os especialistas exigidos pelo escopo. Para UX, são obrigatórias as duas etapas já descritas. Passe objetivo, caminho, SHA da base, restrições, critérios e formato de retorno. Prefira uma consulta focada por risco; agrupe assuntos compatíveis e reutilize instâncias existentes. Não permita delegação circular nem alterações concorrentes nos mesmos arquivos.
4. O agente principal consolida recomendações, implementa a mudança mínima e executa os testes existentes. Dados pessoais, backups e históricos do iPad não podem ser enviados a agentes ou publicados. Não mude cache, versão ou código executável em uma entrega apenas de documentação ou ferramentas internas.
5. Após a implementação, solicite uma revisão técnica/QA a uma instância separada que não tenha implementado a diferença. Essa função transversal não cria um novo perfil de estudo. O revisor deve ler a diferença e os testes, confrontar os critérios, informar achados verificáveis, bloqueios, limitações e decisão (aprovado, alterações necessárias ou não executado). O perfil especializado pode acumular essa revisão quando competente para todo o escopo e não tiver editado a mudança. Não atribua a outro agente um parecer que ele não retornou.
6. Corrija bloqueios, teste novamente e peça ao revisor que confira a nova diferença. Vincule a decisão à base e ao head efetivamente revisados; mudança de base ou de conteúdo após o parecer invalida a aprovação. Um parecer inicial ou um check verde isolado não substitui a revisão final. Registre no PR o perfil/função, quem executou (instância separada ou agente principal), escopo, SHAs, achados, decisão e limitações; nunca inclua conteúdo privado.
7. Integre somente após revisão independente final aprovada, testes locais aplicáveis e sucesso de `integridade` e `navegador` para o mesmo candidato do PR, com a base ainda atual. Se o GitHub testar o commit de merge do PR, confirme sua relação com a base e o head revisados. Preserve o ruleset; não contorne, desative ou enfraqueça proteções. Falha, timeout, ausência de revisor ou dúvida sobre o candidato bloqueiam a integração. Informe o que falta ao usuário e mantenha o PR aberto.

O parecer humano ou de uma instância de IA separada não é uma aprovação de conta independente no GitHub. Os checks automatizados verificam código e registros, não autenticam autoria nem garantem que um agente tenha sido executado. Não invente resultados, não autoaprove em nome de terceiros e não confunda emulação de iPad com teste físico.
