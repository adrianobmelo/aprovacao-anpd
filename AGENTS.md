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
| memoria.js | Um cartão por artigo ou item misto e prazos de recuperação |
| auditor-juridico.js | Fontes, vigência, alertas e comparação histórica |
| analista.js | Leitura estatística do histórico |
| corretor.js | Rubrica, arquivo de versões e prioridade de reescrita |
| ux.css e páginas | Apresentação e interação acessível no iPad |

Nenhum novo treino deve gravar em paralelo no histórico ou reagendar por conta própria. Mantenha a revisão programada e a repetição manual. Teste duplo toque, retomada, mudança de dia, isolamento entre disciplinas e cópia antiga. O código do app é local. Os perfis de desenvolvimento não são agentes executados em segundo plano.
