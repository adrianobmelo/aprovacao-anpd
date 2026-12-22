# Aprovação ANPD • aplicativo web

A fonte oficial é https://github.com/adrianobmelo/aprovacao-anpd, branch main.
O repositório adrianobmelo/ANPD é uma ferramenta de linha de comando separada.
Nunca use a branch app/anpd-v4 desse outro projeto, arquivos de conversas, HTML exportado ou ZIP como ponto de partida para atualizar o aplicativo.

## Antes de editar

1. Confira o proprietário, o nome e o endereço de origin. Atualize origin/main e registre o SHA atual. Sem acesso local, leia main pelo GitHub e crie a branch a partir do SHA verificado.
2. Leia index.html, sw.js e o manifesto nessa revisão. Confira a versão da tela inicial e do rodapé. Pare se houver divergência ou se a origem não puder ser conferida.
3. Trabalhe em branch própria baseada na main atual. Se a base avançar, integre a nova main e repita os testes.
4. Use a versão atual como fonte. O piso histórico 5.0 serve apenas para testes. Não reinicie a numeração. Porte mudanças de outras fontes isoladamente após comparar as funcionalidades.

## Antes de integrar

- Preserve a chave anpd-1, os identificadores, a ordem dos itens e os backups. Para mudanças de esquema, escreva e teste uma migração com dados fictícios. Nunca publique progresso pessoal.
- Ao mudar a interface, atualize os dois marcadores de versão. Renove o identificador do cache em sw.js quando alterar arquivos offline. Inclua tudo na mesma entrega.
- Execute node scripts/validar.cjs origin/main HEAD após o commit. No GitHub, confira o resultado de integridade. Nunca desative o teste para passar uma regressão.
- Revise a diferença completa e teste biblioteca, mapas, questões, discursiva, importação e modo offline. Informe testes não executados.
- Use pull request para mudanças do aplicativo. Evite push direto e nunca force atualizações. Confira o SHA da base antes da integração.
- Consulte README.md para recuperação e limites dos testes.
