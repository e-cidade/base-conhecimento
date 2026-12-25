# Contabilidade

Mantém o plano de contas, transforma os atos dos outros módulos em lançamentos, emite balancetes e demonstrativos e encerra o exercício.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 23/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

A pasta `contabilidade` também guarda telas de configuração, contratos e tributos. Esta página trata só da parte contábil.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Manter o plano de contas PCASP e o orçamentário | [`con1_planocontapcasp001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con1_planocontapcasp001.php), [`con1_conplanoorcamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con1_conplanoorcamento001.php) |
| Vincular os dois planos | [`con4_vinculomanualpcasp001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_vinculomanualpcasp001.php), [`con4_vinculoautomaticopcasp001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_vinculoautomaticopcasp001.php) |
| Cadastrar documentos e eventos contábeis, com suas regras | [`con1_conhistdoc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con1_conhistdoc001.php), [`con1_cadastrotransacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con1_cadastrotransacao001.php) |
| Exportar e importar transações | [`con1_exportartransacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con1_exportartransacao001.php), [`con1_importartransacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con1_importartransacao001.php) |
| Consultar lançamentos e procurar inconsistências | [`con3_consultacontabilidade001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con3_consultacontabilidade001.php), [`con3_consistenciacontabil001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con3_consistenciacontabil001.php) |
| Reprocessar lançamentos e saldos | [`con4_processalancamentos001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_processalancamentos001.php), [`con4_reprocessasaldosbalancete001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_reprocessasaldosbalancete001.php) |
| Manter e implantar saldo de conta corrente | [`con4_manutsaldocontacorrente001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_manutsaldocontacorrente001.php), [`con4_contacorrenteimplantasaldo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_contacorrenteimplantasaldo001.php) |
| Inscrever passivo sem suporte orçamentário | [`con4_passivoinscricao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_passivoinscricao001.php) |
| Emitir balancete de verificação e razão | [`con2_balancverificacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con2_balancverificacao001.php), [`con2_razaocontas001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con2_razaocontas001.php) |
| Emitir demonstrativos (DCASP) e a Matriz de Saldos Contábeis | [`con2_relatoriosdcasp001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con2_relatoriosdcasp001.php), [`con4_gerarmsc.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_gerarmsc.php) |
| Definir a data limite do período | [`con1_condataconf002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con1_condataconf002.php) |
| Abrir e encerrar o exercício | [`con1_conaberturaexe001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con1_conaberturaexe001.php), [`con4_processaencerramentopcasp.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_processaencerramentopcasp.php) |

## Como nasce um lançamento

1. Cada ato, como empenhar ou liquidar, corresponde a um **documento** (`conhistdoc`).
2. O documento tem uma **transação** por exercício e instituição (`contrans`).
3. A transação tem um ou mais **lançamentos** (`contranslan`), e cada um tem **regras** com as contas de débito e crédito (`contranslr`).
4. Ao executar, o sistema grava o lançamento em `conlancam` e as partidas em `conlancamval`.

O código principal está em [`EventoContabil.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/EventoContabil.model.php) e [`EventoContabilLancamento.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/EventoContabilLancamento.model.php).

## Regras que o código aplica

### Lançamentos

- Se o documento não tiver transação no exercício e na instituição, aparece "Documento não encontrado para o ano" ([`EventoContabil`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/EventoContabil.model.php#L116)).
- Um lançamento marcado como obrigatório para o processo se nenhuma regra indicar as contas; se não for obrigatório, é ignorado ([`EventoContabilLancamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/EventoContabilLancamento.model.php#L460)).
- As contas de débito e crédito precisam ter reduzido no exercício ([`EventoContabilLancamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/EventoContabilLancamento.model.php#L470)).
- O banco pode recusar o lançamento com "DATA INVALIDA" ([`executaLancamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/EventoContabil.model.php#L438)). A validação que gera esse aviso não foi localizada no repositório. Confira a data limite do período.

### Plano de contas

- O estrutural não pode se repetir ([`salvar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/planoconta/ContaPlanoPCASP.model.php#L87)).
- Conta do subsistema de informações patrimoniais exige o indicador de superávit financeiro ([`salvar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/planoconta/ContaPlanoPCASP.model.php#L97)).
- Um reduzido com lançamentos ou saldo inicial, no exercício atual ou nos seguintes, não pode ser excluído ([`removerReduzido`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/planoconta/ContaPlanoPCASP.model.php#L467)).

### Encerramento do exercício

- As variações patrimoniais são encerradas primeiro. Depois vêm natureza orçamentária e controle, junto com restos a pagar ([`con4_processaencerramentopcasp.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_processaencerramentopcasp.RPC.php#L151)).
- O encerramento de natureza orçamentária e controle exige regras cadastradas ([`encerrarSistemaOrcamentario`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/EncerramentoExercicio.model.php#L593)).
- O cancelamento segue a ordem inversa ([`con4_processaencerramentopcasp.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_processaencerramentopcasp.RPC.php#L283)) e exclui os lançamentos do encerramento ([`cancelar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/EncerramentoExercicio.model.php#L222)).
- Cada etapa só pode ser processada uma vez, até ser cancelada.

> **Ponto a testar:** as etapas "transferência dos créditos empenhados para RP" e "implantação de saldos" usam o mesmo código, 8 ([constantes](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contabilidade/EncerramentoExercicio.model.php#L49)). Como a tela verifica a transferência primeiro ([`con4_processaencerramentopcasp.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_processaencerramentopcasp.RPC.php#L126)), pela leitura do código, pedir a implantação de saldos executa a transferência. Teste em uma cópia do banco antes de encerrar o exercício.

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`conplano`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conplano_classe.php) | Plano de contas PCASP, por exercício |
| [`conplanoorcamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conplanoorcamento_classe.php) | Plano de contas orçamentário |
| [`conplanoconplanoorcamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conplanoconplanoorcamento_classe.php) | Vínculo entre os dois planos |
| [`conplanoreduz`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conplanoreduz_classe.php) | Reduzidos, por instituição e recurso |
| [`conplanoexe`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conplanoexe_classe.php) | Saldos de abertura do exercício |
| [`conhistdoc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conhistdoc_classe.php) | Documentos contábeis |
| [`contrans`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_contrans_classe.php) | Transações por documento, exercício e instituição |
| [`contranslan`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_contranslan_classe.php) | Lançamentos de cada transação |
| [`contranslr`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_contranslr_classe.php) | Regras com contas de débito e crédito |
| [`conlancam`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conlancam_classe.php) | Lançamentos: data, exercício e valor |
| [`conlancamval`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conlancamval_classe.php) | Partidas, com débito e crédito |
| [`conlancamdoc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conlancamdoc_classe.php) | Documento de cada lançamento |
| [`conlancamemp`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conlancamemp_classe.php) | Empenho de cada lançamento |
| [`conlancaminstit`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conlancaminstit_classe.php) | Instituição de cada lançamento |
| [`contacorrente`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_contacorrente_classe.php) | Tipos de conta corrente contábil |
| [`contacorrentedetalhe`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_contacorrentedetalhe_classe.php) | Detalhes: recurso, credor, empenho e outros |
| [`inscricaopassivo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_inscricaopassivo_classe.php) | Passivos sem suporte orçamentário |
| [`condataconf`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_condataconf_classe.php) | Datas limite dos períodos contábil e patrimonial |
| [`conencerramento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conencerramento_classe.php) | Encerramentos realizados |

## Ligação com outros módulos

- **[Empenho](empenho.md):** empenho, liquidação, pagamento e restos a pagar.
- **[Material](material.md) e [Patrimônio](patrimonio.md):** movimentação de estoque, depreciação, reavaliação e baixa.
- **[Contratos](contratos.md):** lançamentos de controle. O apostilamento respeita a data do período patrimonial.
- **[Tesouraria](tesouraria.md):** arrecadação de receita e slips.
- **[Orçamento](orcamento.md):** abertura do exercício e suplementações.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
