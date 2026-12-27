# Aprovação ANPD

[Aplicativo](https://adrianobmelo.github.io/aprovacao-anpd/) · [Fonte oficial](https://github.com/adrianobmelo/aprovacao-anpd/tree/main) · [Procedimento de atualização](AGENTS.md)

O aplicativo fica na raiz deste repositório. A versão em produção deve ser conferida em main. O outro projeto chamado ANPD contém uma ferramenta de linha de comando.

## Referência de recuperação

A [entrega 5.0](https://github.com/adrianobmelo/aprovacao-anpd/tree/d2d9ffc089bdbc87dd37ce7a8936ac81f09b81df) contém 16 mapas, 61 fichas de provas, 111 itens no banco, 81 entradas no texto legal e 13 módulos do curso. O total de entradas legais inclui referências históricas e não indica quantos dispositivos estão vigentes.

O commit preserva o programa. O progresso pessoal fica no navegador. Exporte uma cópia antes de trocar de dispositivo ou testar migrações. Nunca envie esse arquivo ao repositório.

Para recuperar uma entrega, crie uma branch a partir da main atual, compare os arquivos com o commit conhecido, recupere só o necessário e publique uma versão superior com cache novo após a revisão. Não reescreva o histórico.

## Revisão de experiência de uso

O fluxo de revisão está no [AGENTS.md](AGENTS.md). O job integridade confere o parecer de UX associado aos arquivos alterados e executa casos de teste em um repositório temporário. O job navegador testa as quatro disciplinas no Chrome com dados fictícios, incluindo seis tamanhos de tela, temas, texto ampliado, toque, teclado e uso offline. A emulação não substitui a verificação em iPad físico.

Para reproduzir a verificação do parecer, use node scripts/teste-revisao-ux.cjs. Para conferir quais arquivos exigem parecer, use node scripts/revisao-ux.cjs origin/main HEAD depois do commit. Os jobs executam testes e conferem evidências declaradas. Eles não invocam um modelo de IA nem autenticam a autoria do parecer.

## Verificação

Com Git e Node 20 ou superior, em uma branch atualizada e com as alterações commitadas:

    git fetch origin main
    node scripts/validar.cjs origin/main HEAD

O teste compara a entrega candidata com a base e com o piso 5.0. Valida a origem, ancestralidade, marcadores de versão, mudança de cache, arquivos offline, sintaxe e conjuntos de identificadores. Carrega o início do programa com dados fictícios para detectar perda de notas, histórico e anotações de mapas. Execute apenas em código confiável.

A ação Integridade ANPD roda em pull requests para main e após push em main. Para impedir integração mesmo com falha, configure um ruleset ativo em main exigindo pull request e os status integridade e navegador, bloqueando exclusão e force push. Um teste após push apenas detecta o problema. A ação não controla outros repositórios.

A cada entrega, teste também a restauração de uma cópia fictícia, leitura, grifos, áudio, navegação em mapas, resolução de questões e atualização offline no Safari. O teste estrutural não cobre esses fluxos completos nem confere a legislação.
