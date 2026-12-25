# Orçamento

Cuida do planejamento e do orçamento anual: PPA, dotações, previsão de receita, reservas de saldo, suplementações e cronograma de desembolso.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 25/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar a lei do PPA e lançar receitas e despesas | [`orc1_ppalei001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_ppalei001.php), [`orc4_ppareceitasmanual001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_ppareceitasmanual001.php), [`orc4_ppadespesamanual001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_ppadespesamanual001.php) |
| Homologar uma perspectiva do PPA e levá-la ao orçamento | [`orc4_homologarperspectiva001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_homologarperspectiva001.php), [`orc4_exportappaorcamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_exportappaorcamento001.php) |
| Cadastrar órgãos, unidades, programas, projetos/atividades e recursos | [`orc1_orcorgao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcorgao001.php), [`orc1_orcunidade001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcunidade001.php), [`orc1_orcprograma001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcprograma001.php), [`orc1_orcprojativ001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcprojativ001.php), [`orc1_orctiporec001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orctiporec001.php) |
| Cadastrar dotações e receitas previstas | [`orc1_orcdotacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcdotacao001.php), [`orc1_orcreceita001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcreceita001.php) |
| Copiar dotações do exercício anterior | [`orc4_duplicaorcamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_duplicaorcamento001.php) |
| Reservar saldo de dotação | [`orc1_orcreserva001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcreserva001.php) |
| Definir o limite de suplementação da LOA | [`orc1_orcsuplementacaoparametro001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcsuplementacaoparametro001.php) |
| Cadastrar lei e projeto (decreto), lançar e processar suplementações | [`orc1_orclei001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orclei001.php), [`orc1_orcprojeto001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcprojeto001.php), [`orc1_orcsuplem001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcsuplem001.php) |
| Desprocessar suplementações | [`orc4_despsuplem001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_despsuplem001.php) |
| Configurar metas e acompanhar o cronograma de desembolso | [`orc4_configurarmetasreceita001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_configurarmetasreceita001.php), [`orc4_configurarmetasdespesa001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_configurarmetasdespesa001.php), [`orc4_acompanhamentocronogramadespesa001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_acompanhamentocronogramadespesa001.php) |
| Consultar saldos de dotação e de receita | [`orc3_saldodotacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc3_saldodotacao001.php), [`orc3_saldoreceita001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc3_saldoreceita001.php) |

## Como funciona uma suplementação

1. O **projeto** (decreto) agrupa as suplementações e informa se elas contam no limite da LOA.
2. Cada **suplementação** tem um tipo e recebe dotações a suplementar. Conforme o tipo, recebe também reduções ou receitas.
3. O **processamento** gera os lançamentos contábeis e confere o saldo das dotações.

## Regras que o código aplica

### Dotações e PPA

- A cópia das dotações do exercício anterior é recusada se a instituição já tiver dotações no exercício atual ([`orc4_duplicaorcamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_duplicaorcamento001.php#L281)).
- O PPA é levado ao orçamento um ano por vez, no máximo até o exercício seguinte ao da sessão ([`gerarIntegracao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/ppaVersao.model.php#L654)).

### Inclusão da suplementação

- É preciso configurar os parâmetros de suplementação do exercício ([`orc1_orcsuplemval007.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcsuplemval007.php#L146)).
- Se o projeto usa o limite da LOA, a soma das suas suplementações não pode passar do percentual definido sobre o total das dotações ([`orc1_orcsuplemval007.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcsuplemval007.php#L161)).
- Suplementação por superávit exige valor cadastrado no quadro de superávit e déficit para a fonte, com saldo suficiente ([`ValidaSuplementacaoService`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/services/orcamento/ValidaSuplementacaoService.php#L154)).
- Suplementação por excesso de arrecadação só é barrada por falta de excesso na fonte se o parâmetro de controle estiver ativo ([`orc1_orcsuplemval007.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcsuplemval007.php#L212)).
- A mesma dotação não pode ser suplementada e reduzida no mesmo projeto ([suplementação](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcsuplemval007.php#L363) e [redução](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcsuplemval001.php#L135)).

### Processamento

- O limite da LOA é conferido de novo, agora com todos os projetos do exercício que usam o limite ([`orc4_suplementacoes.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_suplementacoes.RPC.php#L172)).
- O mês do processamento precisa ser o mesmo da data do projeto. O ano não entra nessa comparação ([`orc4_suplementacoes.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc4_suplementacoes.RPC.php#L187)).
- O processamento é desfeito se alguma dotação ficar com saldo negativo ([`processar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/orcamento/suplementacao/Suplementacao.model.php#L672)).
- A função do banco `fc_lancam_suplementacao` também valida os valores ([chamada](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/orcamento/suplementacao/Suplementacao.model.php#L505)). O código dela não foi encontrado no repositório, então suas regras não estão descritas aqui.

> **Ponto a testar:** ao incluir uma redução maior que o saldo disponível, a tela avisa "Dotação sem saldo" ([aviso](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcsuplemval001.php#L103)), mas a verificação seguinte apaga a marca de erro ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/orcamento/orc1_orcsuplemval001.php#L153)). Pela leitura do código, a redução pode ser gravada mesmo assim, e sem a reserva de saldo. A conferência de saldo negativo no processamento continua valendo. Isso não foi testado.

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`ppalei`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_ppalei_classe.php) | Leis do PPA |
| [`ppaversao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_ppaversao_classe.php) | Perspectivas (versões) do PPA |
| [`ppadotacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_ppadotacao_classe.php) | Dotações previstas no PPA |
| [`ppaestimativareceita`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_ppaestimativareceita_classe.php) | Receitas estimadas no PPA |
| [`orcorgao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcorgao_classe.php) | Órgãos |
| [`orcunidade`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcunidade_classe.php) | Unidades orçamentárias |
| [`orcprograma`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcprograma_classe.php) | Programas |
| [`orcprojativ`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcprojativ_classe.php) | Projetos e atividades |
| [`orcelemento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcelemento_classe.php) | Elementos da despesa |
| [`orctiporec`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orctiporec_classe.php) | Recursos (fontes) |
| [`orcdotacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcdotacao_classe.php) | Dotações: classificação e valor previsto, por exercício |
| [`orcfontes`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcfontes_classe.php) | Naturezas da receita |
| [`orcreceita`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcreceita_classe.php) | Receitas previstas |
| [`orcreserva`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcreserva_classe.php) | Reservas de saldo da dotação |
| [`orclei`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orclei_classe.php) | Leis que autorizam alterações |
| [`orcprojeto`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcprojeto_classe.php) | Projetos (decretos) de suplementação |
| [`orcprojlan`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcprojlan_classe.php) | Data e usuário do processamento do projeto |
| [`orcsuplem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcsuplem_classe.php) | Suplementações |
| [`orcsuplemval`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcsuplemval_classe.php) | Dotações da suplementação; valor negativo indica redução |
| [`orcsuplemrec`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcsuplemrec_classe.php) | Receitas da suplementação |
| [`orcsuplemtipo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcsuplemtipo_classe.php) | Tipos de suplementação |
| [`orcparametro`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcparametro_classe.php) | Parâmetros do orçamento, por exercício |
| [`orcsuplementacaoparametro`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcsuplementacaoparametro_classe.php) | Limite de suplementação da LOA |

## Ligação com outros módulos

- **[Compras](compras.md) e [Empenho](empenho.md):** usam as dotações e reservam saldo.
- **[Contabilidade](contabilidade.md):** recebe os lançamentos da abertura do exercício e das suplementações.
- **[Tesouraria](tesouraria.md):** arrecada as receitas previstas.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
