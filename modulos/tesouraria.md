# Tesouraria

Cuida do dinheiro que entra e sai das contas: arrecadação, baixa de arquivos bancários, transferências (slips), boletim diário e conciliação bancária. No código, o módulo se chama `caixa`.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 25/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

A pasta `caixa` também tem telas de débitos, carnês e parcelamentos. Elas ficam fora desta página, por serem assunto da área tributária.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar contas da tesouraria | [`cai1_saltes001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai1_saltes001.php) |
| Cadastrar os terminais de caixa (autenticadoras) | [`cai1_cfautent001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai1_cfautent001.php) |
| Receber pagamentos no caixa | [`cai4_arrecada001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_arrecada001.php) |
| Lançar e autenticar planilhas de arrecadação | [`cai1_planilhalancamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai1_planilhalancamento001.php), [`cai1_planilhaautenticacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai1_planilhaautenticacao001.php) |
| Processar arquivos de retorno do banco e cancelar a baixa | [`cai4_baixabanco002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_baixabanco002.php), [`cai4_cancelabaixabanco001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_cancelabaixabanco001.php) |
| Transferir entre contas da mesma instituição | [`cai4_transferenciabancaria001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_transferenciabancaria001.php) |
| Conceder e receber transferências entre instituições | [`cai4_concessaotransferenciafinanceira001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_concessaotransferenciafinanceira001.php), [`cai4_recebimentotransferencia001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_recebimentotransferencia001.php) |
| Receber e devolver caução | [`cai4_recebimentocaucao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_recebimentocaucao001.php), [`cai4_devolucaocaucao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_devolucaocaucao001.php) |
| Receber e pagar depósitos de diversas origens | [`cai4_recebimentodepositodiversasorigens001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_recebimentodepositodiversasorigens001.php), [`cai4_pagamentodepositodiversasorigens001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_pagamentodepositodiversasorigens001.php) |
| Alterar e anular slip | [`cai4_alteracaoslip001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_alteracaoslip001.php), [`cai4_anularslip001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_anularslip001.php) |
| Liberar e emitir o boletim da tesouraria | [`cai4_liberabol001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_liberabol001.php), [`cai2_emissbol001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai2_emissbol001.php) |
| Conciliar contas com o extrato | [`cai4_concbancnovo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_concbancnovo001.php), [`cai4_concbanc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_concbanc001.php) |

## Termos usados no sistema

- **Autenticação:** registro do movimento no caixa, com terminal, data e número. Fica na tabela `corrente`.
- **Slip:** documento das movimentações que não passam por empenho, como transferências, cauções e depósitos.
- **Planilha de arrecadação:** lista de receitas lançada à mão, depois autenticada.
- **Boletim:** resumo diário da tesouraria, que é liberado para a contabilidade.

## Regras que o código aplica

### Terminal e contas

- Para autenticar um slip, o IP do computador precisa estar cadastrado como caixa da instituição ([`executaAutenticacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/caixa/slip/Transferencia.model.php#L304)).
- Uma conta com movimentos não pode ser excluída ([`cai1_saltes003.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai1_saltes003.php#L55)).

### Arrecadação

- A data da planilha precisa ser posterior ao encerramento do período contábil, se houver um registrado ([`cai4_planilhaarrecadacao.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_planilhaarrecadacao.RPC.php#L111)).
- Para arrecadar, a conta da receita precisa ter vínculo com o PCASP, grupo do orçamento e reduzido ([`ArrecadacaoReceitaOrcamentaria`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/caixa/ArrecadacaoReceitaOrcamentaria.model.php#L252)).
- Uma planilha autenticada não pode ser excluída ([`excluir`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/caixa/PlanilhaArrecadacao.model.php#L310)). Há uma operação separada, que estorna e exclui a autenticação ([`cai4_planilhaarrecadacao.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_planilhaarrecadacao.RPC.php#L535)).
- O estorno é recusado se a planilha não estiver autenticada, se o terminal não estiver cadastrado ou se ela estiver ligada a um slip ativo ([migração](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/20211223195124_oc15635_new.php#L92)). Esta regra vem da versão de 23/12/2021 da função `fc_estornoplanilha`; a instalada em cada banco pode ser outra.

### Baixa bancária

- A tela não deixa cancelar a baixa se o boletim do dia já estiver liberado ou processado. Se estiver só liberado, cancele antes a liberação ([`cai4_cancelabaixabanco001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_cancelabaixabanco001.php#L186)).
- Se a contabilidade já estiver encerrada na data da autenticação, o cancelamento da autenticação é recusado ([`cai4_cancelabaixabancoRPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_cancelabaixabancoRPC.php#L237)).

### Slips

- Na transferência bancária, as contas de débito e crédito precisam estar ativas na data. No recebimento de caução e de depósitos, a exigência vale para a conta de débito ([`cai4_transferencia.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_transferencia.RPC.php#L176)).
- Se a conta de crédito for do recurso do Fundeb, é obrigatório informar a finalidade do pagamento ([`cai4_transferencia.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_transferencia.RPC.php#L234)).
- Um slip com forma de pagamento configurada na agenda não pode ser alterado ([`save`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/slip.model.php#L362)) nem anulado ([`cai4_anularslip001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_anularslip001.php#L85)).
- Uma transferência entre instituições já recebida só pode ser anulada depois do estorno do recebimento ([`anular`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/caixa/slip/TransferenciaFinanceira.model.php#L297)).

> **Ponto a testar:** a exclusão de slip deveria ser recusada quando ele já foi autenticado e não foi anulado. No código, a verificação usa `numrows = 0`, que atribui o valor em vez de comparar, e por isso nunca barra a exclusão ([`excluir`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/caixa/slip/Transferencia.model.php#L985)). Outras travas, como as chaves do banco, podem impedir a operação. Isso não foi testado.

### Boletim e conciliação

- Depois de lançado na contabilidade, o boletim não pode mais ser liberado nem ter a liberação cancelada ([`cai4_liberabol001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_liberabol001.php#L82)).
- Na conciliação nova, lançamentos com data posterior à da conciliação não são processados ([`cai4_conciliacaoBancariaNovo.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_conciliacaoBancariaNovo.RPC.php#L543)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`saltes`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_saltes_classe.php) | Contas da tesouraria e seus saldos |
| [`cfautent`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cfautent_classe.php) | Terminais de caixa, por IP e instituição |
| [`corrente`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_corrente_classe.php) | Autenticações: terminal, data, número, conta e valor |
| [`cornump`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cornump_classe.php) | Débitos e receitas de cada autenticação |
| [`placaixa`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_placaixa_classe.php) | Planilhas de arrecadação |
| [`placaixarec`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_placaixarec_classe.php) | Receitas da planilha |
| [`corplacaixa`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_corplacaixa_classe.php) | Ligação da planilha com a autenticação |
| [`disarq`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_disarq_classe.php) | Arquivos de retorno do banco |
| [`disbanco`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_disbanco_classe.php) | Registros dos arquivos de retorno |
| [`slip`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_slip_classe.php) | Slips: contas, valor e situação |
| [`sliptipooperacaovinculo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_sliptipooperacaovinculo_classe.php) | Tipo de operação do slip |
| [`slipcorrente`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_slipcorrente_classe.php) | Ligação do slip com a autenticação |
| [`slipanul`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_slipanul_classe.php) | Anulações de slip |
| [`transferenciafinanceira`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_transferenciafinanceira_classe.php) | Transferências entre instituições |
| [`transferenciafinanceirarecebimento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_transferenciafinanceirarecebimento_classe.php) | Recebimento dessas transferências |
| [`boletim`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_boletim_classe.php) | Boletins diários: liberação e lançamento na contabilidade |
| [`extrato`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_extrato_classe.php) | Extratos bancários |
| [`extratolinha`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_extratolinha_classe.php) | Linhas do extrato |
| [`conciliacaobancaria`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conciliacaobancaria_classe.php) | Conciliação por conta e data, com saldo do extrato |
| [`conciliacaobancarialancamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conciliacaobancarialancamento_classe.php) | Lançamentos conciliados |
| [`conciliacaobancariapendencia`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_conciliacaobancariapendencia_classe.php) | Pendências da conciliação |

## Ligação com outros módulos

- **[Empenho](empenho.md):** a agenda de pagamentos fica lá; os pagamentos são autenticados na tesouraria.
- **[Orçamento](orcamento.md):** fornece as receitas previstas.
- **[Contabilidade](contabilidade.md):** recebe os lançamentos da arrecadação e dos slips.
- **Tributos ([IPTU](iptu.md), [ISSQN](issqn.md) e [arrecadação](arrecadacao.md)):** emite os débitos pagos no caixa ou no banco.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
