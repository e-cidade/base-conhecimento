# Dívida ativa

Cuida dos débitos vencidos que o município inscreve em dívida: inscrição, livro, certidão (CDA), parcelamento, prescrição e envio para cobrança.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 25/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar procedências e parâmetros | [`div1_proced001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div1_proced001.php), [`div4_pardiv001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_pardiv001.php) |
| Inscrever débitos em dívida, em lote ou por contribuinte | [`div4_importadivida001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_importadivida001.php), [`div4_importa001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_importa001.php) |
| Incluir uma dívida manualmente | [`div1_divida001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div1_divida001.php) |
| Cancelar a inscrição em dívida | [`div4_cancimportdiv001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_cancimportdiv001.php) |
| Processar o livro da dívida e o das CDAs | [`div4_processalivro001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_processalivro001.php), [`div4_processalivrocda001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_processalivrocda001.php) |
| Gerar CDAs a partir de uma lista | [`cai4_gercdalista001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_gercdalista001.php) |
| Alterar e cancelar CDAs | [`div4_alteracda001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_alteracda001.php), [`div4_cancelcda001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_cancelcda001.php), [`div4_cancelcdageral001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_cancelcdageral001.php) |
| Registrar movimentações da CDA na cobrança extrajudicial | [`div4_movimentacaocda001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_movimentacaocda001.php) |
| Prescrever débitos e anular a prescrição | [`cai4_prescrevedebitos001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_prescrevedebitos001.php), [`cai4_prescrevedebitosgeral001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_prescrevedebitosgeral001.php), [`div4_anulaprescricao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_anulaprescricao001.php) |
| Gerar petições iniciais | [`jur4_gerainicial001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/juridico/jur4_gerainicial001.php) |

## Como funciona

1. A **inscrição** encerra o débito de origem e cria um novo, do tipo dívida ativa. O vínculo com o débito antigo fica guardado.
2. O **livro** organiza as dívidas em folhas.
3. A **CDA** reúne dívidas ou parcelamentos do contribuinte.
4. A CDA pode seguir para **protesto** ou virar uma **petição inicial** na Justiça.

Em qualquer etapa, o débito pode ser parcelado. As regras do parcelamento estão na página de [arrecadação](arrecadacao.md).

## Regras que o código aplica

### Inscrição e livro

- Na importação geral, há três opções: levar só as parcelas vencidas, só os débitos com todas as parcelas vencidas ou tudo ([`div4_importadivida003.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_importadivida003.php#L132)).
- A inscrição não pode ser cancelada se o débito tiver pagamento parcial ([`div4_cancimportdiv002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_cancimportdiv002.php#L97)).
- Para incluir dívidas em um livro que já existe, é preciso marcar a opção complementar ([`div4_processalivro001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_processalivro001.php#L268)).
- Cada folha do livro recebe até 30 dívidas ([`div4_processalivro001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_processalivro001.php#L318)).

### CDA e petição inicial

- CDA em cobrança extrajudicial, com situação enviada ou protestada, não pode ser cancelada ([`div4_cancelcda001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_cancelcda001.php#L60)) nem entrar em uma petição inicial ([`jur4_gerainicial001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/juridico/jur4_gerainicial001.php#L347)).
- O cancelamento total de uma CDA é recusado se ela já estiver em uma petição inicial ([`div4_cancelcda001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_cancelcda001.php#L94)).
- A petição inicial não pode ser anulada enquanto estiver parcelada ([`anulaInicial`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/inicial.model.php#L313)).

## Pontos a testar

Pela leitura do código, estes trechos podem falhar. Nada disso foi testado.

- **Cancelamento de CDA.** A consulta que procura protestos mistura `and` e `or` sem parênteses ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_cancelcda001.php#L77)). Assim, basta existir um título protestado de qualquer CDA para o cancelamento de todas ser recusado.
- **Nova importação de uma dívida.** Quando o débito já tem dívida, o código usa `$k03_tipo = 20`, que atribui em vez de comparar, e monta a exclusão da dívida antiga, mas executa outra consulta ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/divida_ativa/div4_importadivida003.php#L497)). A dívida antiga pode continuar gravada, sem o vínculo com a matrícula.
- **Relatório de débitos prescritos.** O total de cada linha usa campos que não existem na consulta ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_prescrevedebitos003.php#L110)) e pode sair errado. O filtro por usuário também usa um campo que não está nas tabelas consultadas ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_prescrevedebitos003.php#L59)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`proced`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_proced_classe.php) | Procedências da dívida, com a receita |
| [`pardiv`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pardiv_classe.php) | Parâmetros da dívida ativa |
| [`divida`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_divida_classe.php) | Dívidas inscritas, com exercício, livro e folha |
| [`divold`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_divold_classe.php) | Vínculo da dívida com o débito de origem |
| [`divimporta`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_divimporta_classe.php) | Importações para a dívida |
| [`divmatric`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_divmatric_classe.php) | Matrícula do imóvel ligada à dívida |
| [`divinscr`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_divinscr_classe.php) | Inscrição municipal ligada à dívida |
| [`certid`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_certid_classe.php) | Certidões (CDA) |
| [`certdiv`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_certdiv_classe.php) | Dívidas da CDA |
| [`certter`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_certter_classe.php) | Parcelamentos da CDA |
| [`acertid`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acertid_classe.php) | Cancelamentos de CDA |
| [`certidlivro`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_certidlivro_classe.php) | Livros de CDA |
| [`certidlivrofolha`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_certidlivrofolha_classe.php) | Folha de cada CDA no livro |
| [`certidcartorio`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_certidcartorio_classe.php) | CDAs enviadas a cartório |
| [`prescricao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_prescricao_classe.php) | Prescrições |
| [`arreprescr`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arreprescr_classe.php) | Débitos prescritos |
| [`inicial`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_inicial_classe.php) | Petições iniciais |
| [`inicialcert`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_inicialcert_classe.php) | CDAs de cada petição inicial |

## Ligação com outros módulos

- **[Arrecadação](arrecadacao.md):** guarda os débitos, os recibos e os parcelamentos.
- **[Cadastro imobiliário e IPTU](iptu.md) e [ISSQN](issqn.md):** dão origem a débitos que podem virar dívida.
- **Jurídico:** acompanha as petições iniciais e os processos. Ainda não tem página.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
- Integração com cartórios de protesto e com tribunais.
