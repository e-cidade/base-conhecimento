# Empenho

Cuida da despesa depois da compra: autorização, empenho, liquidação da nota, retenções, ordem de pagamento, pagamento e restos a pagar.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 23/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Incluir autorização de empenho | [`emp1_empautoriza001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp1_empautoriza001.php) |
| Emitir empenho a partir da autorização | [`emp4_empempenho001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_empempenho001.php) |
| Anular empenho | [`emp4_anularempenho001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_anularempenho001.php) |
| Emitir ordem de compra | [`emp4_ordemCompra001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_ordemCompra001.php) |
| Liquidar, com ou sem ordem de compra | [`emp4_liquida001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_liquida001.php), [`emp4_liquidarsemordem001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_liquidarsemordem001.php) |
| Estornar liquidação | [`emp4_estornaliquidacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_estornaliquidacao001.php) |
| Cadastrar tipos de retenção e lançar retenções na nota | [`emp1_retencaotiporec001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp1_retencaotiporec001.php), [`emp4_lancarretencao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_lancarretencao001.php) |
| Preparar pagamentos na agenda e emitir cheques | [`emp4_empageforma001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_empageforma001.php), [`emp4_empageformache001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_empageformache001.php) |
| Pagar os movimentos da agenda | [`emp4_pagamentoagenda001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_pagamentoagenda001.php) |
| Gerar arquivo para o banco e processar o retorno | [`emp4_empageconfgera001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_empageconfgera001.php), [`emp4_empageretorno001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_empageretorno001.php) |
| Anular restos a pagar, não processados e processados | [`emp4_anularrpnaoproc.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_anularrpnaoproc.php), [`emp4_anularrpproc.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp4_anularrpproc.php) |
| Controlar prestação de contas de adiantamentos | [`emp1_emppresta001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp1_emppresta001.php), [`emp1_empprestaencerra.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp1_empprestaencerra.php) |
| Emitir nota de empenho e consultar | [`emp2_emitenotaemp001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp2_emitenotaemp001.php), [`emp1_empconsulta001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/empenho/emp1_empconsulta001.php) |

## Regras que o código aplica

Várias conferências ficam na função do banco `fc_verifica_lancamento`. As regras abaixo com link para a migração vêm da versão mais recente encontrada no repositório, de 26/03/2021. A função instalada em cada banco pode ser outra.

### Autorização e empenho

- A autorização reserva saldo na dotação até 31 de dezembro ([`reservarSaldo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/empenho/AutorizacaoEmpenho.model.php#L1001)). Para anulá-la, a reserva precisa ser excluída antes ([`anularAutorizacaoEmpenho`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/empenho/AutorizacaoEmpenho.model.php#L1074)).
- Só é possível empenhar uma autorização com reserva de saldo e com saldo na dotação ([migração](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/20210326132906_oc14294.php#L111)).
- Dois parâmetros definem se é permitido empenhar com data anterior ao último empenho ou posterior à data do servidor ([migração](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/20210326132906_oc14294.php#L83)).
- Só pode ser anulado o valor que ainda não foi liquidado nem anulado ([`anularEmpenho`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/empenho.php#L2650)).

### Liquidação

- A data da liquidação não pode ser anterior à do empenho ([`liquidar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/empenho.php#L216)).
- Na ordem de compra gerada pelo empenho, a data da nota também não pode ser anterior, exceto em despesa de exercícios anteriores, com elemento 92 ([`gerarOrdemCompra`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/empenho.php#L2233)).
- Na liquidação comum, o valor precisa caber no saldo a liquidar ([migração](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/20210326132906_oc14294.php#L363)).

### Estorno da liquidação

O estorno é recusado quando:

- a ordem de pagamento tem movimento configurado na agenda ([`estornaOP`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/empenho.php#L1386));
- a nota tem item com entrada no estoque por ordem de compra do tipo 2 ([`estornarLiquidacaoAJAX`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/empenho.php#L1996));
- a nota de autônomo já está vinculada à geração da Sefip ([`estornaLiq`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/empenho.php#L1034)).

### Retenções e pagamento

- O mesmo tipo de retenção não pode ser lançado duas vezes na nota ([`addRetencao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/retencaoNota.model.php#L187)).
- O pagamento precisa caber no valor liquidado e ainda não pago ([migração](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/20210326132906_oc14294.php#L449)).
- Se o parâmetro de controle de saldo estiver ativo, que é o padrão, o cheque só é emitido com saldo na conta pagadora ([`emiteCheque`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/agendaPagamento.model.php#L750)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`empautoriza`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empautoriza_classe.php) | Autorização: credor, valor, tipo de compra e anulação |
| [`empautitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empautitem_classe.php) | Itens da autorização |
| [`empautidot`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empautidot_classe.php) | Dotação da autorização |
| [`orcreserva`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcreserva_classe.php) | Reservas de saldo da dotação |
| [`orcreservaaut`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_orcreservaaut_classe.php) | Ligação da reserva com a autorização |
| [`empempenho`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empempenho_classe.php) | Empenho: número, exercício, dotação, credor e valores |
| [`empempaut`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empempaut_classe.php) | Ligação do empenho com a autorização |
| [`empempitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empempitem_classe.php) | Itens do empenho |
| [`empelemento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empelemento_classe.php) | Valores empenhado, liquidado, anulado e pago por elemento |
| [`empanulado`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empanulado_classe.php) | Anulações, com motivo |
| [`empnotaele`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empnotaele_classe.php) | Valores da nota por elemento |
| [`empnotaitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empnotaitem_classe.php) | Itens da nota |
| [`pagordemele`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pagordemele_classe.php) | Valores da ordem de pagamento |
| [`pagordemnota`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pagordemnota_classe.php) | Ligação da ordem com a nota |
| [`retencaotiporec`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_retencaotiporec_classe.php) | Tipos de retenção, com alíquota e receita |
| [`retencaoreceitas`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_retencaoreceitas_classe.php) | Retenções calculadas |
| [`empage`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empage_classe.php) | Agenda de pagamentos |
| [`empagemov`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empagemov_classe.php) | Movimentos da agenda |
| [`empresto`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empresto_classe.php) | Saldos dos restos a pagar por exercício |
| [`emppresta`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_emppresta_classe.php) | Prestação de contas |

As tabelas `empnota` (nota) e `pagordem` (ordem de pagamento) completam o ciclo.

## Ligação com outros módulos

- **[Compras](compras.md), [Licitações](licitacoes.md) e [Contratos](contratos.md):** geram autorizações de empenho.
- **[Orçamento](orcamento.md):** fornece as dotações e o saldo.
- **[Material](material.md) e [Patrimônio](patrimonio.md):** recebem os itens das notas.
- **[Contabilidade](contabilidade.md):** empenho, liquidação e pagamento geram lançamentos.
- **[Tesouraria](tesouraria.md):** autentica os pagamentos.
- **[Folha de pagamento](folha-de-pagamento.md):** gera os empenhos da folha.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
