# Arrecadação

Cuida da vida dos débitos do contribuinte: consulta, recibo, parcelamento, desconto, crédito, suspensão e cancelamento. Serve a todos os tributos.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 25/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Consultar a situação financeira do contribuinte | [`cai3_gerfinanc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai3_gerfinanc001.php) |
| Cadastrar tipos de débito e convênios de cobrança | [`cai1_tipodebito001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai1_tipodebito001.php), [`arr1_cadconvenios001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr1_cadconvenios001.php) |
| Emitir e cancelar recibos | [`cai4_recibo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_recibo001.php), [`cai4_cancelarecibopaga001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_cancelarecibopaga001.php) |
| Cadastrar regras de parcelamento | [`cai1_cadtipoparc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai1_cadtipoparc001.php) |
| Anular ou reativar um parcelamento | [`cai4_anulaparc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_anulaparc001.php), [`arr4_retornaparcelamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_retornaparcelamento001.php) |
| Lançar desconto manual | [`arr4_descontomanual001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_descontomanual001.php) |
| Lançar, compensar e transferir créditos | [`arr4_creditomanual001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_creditomanual001.php), [`arr4_compensarCredito001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_compensarCredito001.php), [`arr4_transferenciacredito001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_transferenciacredito001.php) |
| Definir regras de compensação | [`arr1_regracompensacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr1_regracompensacao001.php) |
| Alterar e finalizar suspensões | [`arr4_alterasuspensao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_alterasuspensao001.php), [`arr4_finalizasuspensao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_finalizasuspensao001.php) |
| Processar ou desfazer o cancelamento de débitos | [`cai4_processacanc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_processacanc001.php), [`cai4_retcancdebitos001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai4_retcancdebitos001.php) |
| Alterar vencimentos em lote | [`arr4_alteravencimento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_alteravencimento001.php) |
| Emitir declaração de quitação | [`arr4_declquitacaoind001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_declquitacaoind001.php), [`arr4_declquitacaoger001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_declquitacaoger001.php) |

## Como o débito é guardado

Cada débito tem um código, o **numpre**, e uma ou mais **parcelas**. Ele muda de tabela conforme a situação:

| Situação | Tabela |
| --- | --- |
| Em aberto | `arrecad` |
| Pago | `arrepaga`; o débito original vai para `arrecant` |
| Cancelado | `arrecant` |
| Suspenso | `arresusp` |
| Inscrito em dívida | o débito original vai para `arreold` |

O vínculo com o contribuinte fica em `arrenumcgm`, `arrematric` (imóvel) e `arreinscr` (inscrição municipal).

## Regras que o código aplica

### Parcelamento

As regras do cálculo foram lidas na função `fc_parcelamento`, na versão de 28/07/2022. A instalada no banco pode ser outra.

- Só aparecem as regras de parcelamento válidas na data e para o tipo de débito ([`cai3_gerfinanc062.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/caixa/cai3_gerfinanc062.php#L330)).
- Dívida normal e dívida ajuizada não podem entrar no mesmo parcelamento ([`fc_parcelamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/20220728180450_oc18009_fc_parcelamento.php#L344)).
- Para reparcelar, é preciso marcar todas as parcelas em aberto do parcelamento anterior ([`fc_parcelamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/20220728180450_oc18009_fc_parcelamento.php#L471)).
- O tipo de débito precisa estar configurado para parcelamento ([`fc_parcelamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/20220728180450_oc18009_fc_parcelamento.php#L405)).
- Um parcelamento só pode ser reativado se não tiver parcelas em aberto e se os débitos de origem não tiverem pagamento ou cancelamento ([`arr4_retornaparcelamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_retornaparcelamento001.php#L123)).

### Créditos

- O valor e a regra de compensação são obrigatórios ([`realizarCompensacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/arrecadacao/CreditoCompensacao.model.php#L260)).
- Na regra proporcional, o que sobra em aberto deve ser zero ou pelo menos R$ 1,00 por débito ([`realizarCompensacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/arrecadacao/CreditoCompensacao.model.php#L294)).
- Crédito já usado, mesmo em parte, não pode ser excluído ([`arr4_manutencaoAbatimento.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_manutencaoAbatimento.RPC.php#L73)).
- A transferência exige um CGM de destino diferente do de origem ([`CreditoTransferencia`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/arrecadacao/CreditoTransferencia.model.php#L142)).

### Suspensão, recibo e vencimento

- A suspensão precisa de um processo ([`incluirSuspensao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/suspensaoDebitos.model.php#L44)).
- Recibo avulso não pode ser cancelado pela rotina de recibos de débitos ([`cancelar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/recibo.model.php#L1121)).
- A alteração de vencimentos exige período, nova data e ao menos um tipo de débito ([`arr4_alteravencimento.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/arrecadacao/arr4_alteravencimento.RPC.php#L104)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`arretipo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arretipo_classe.php) | Tipos de débito |
| [`tabrec`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_tabrec_classe.php) | Receitas da tesouraria, com juros e multa |
| [`arrecad`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arrecad_classe.php) | Débitos em aberto |
| [`arrepaga`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arrepaga_classe.php) | Débitos pagos |
| [`arrecant`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arrecant_classe.php) | Débitos pagos ou cancelados, com os dados originais |
| [`arreold`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arreold_classe.php) | Débitos substituídos, como os inscritos em dívida |
| [`arrehist`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arrehist_classe.php) | Histórico do débito |
| [`arrenumcgm`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arrenumcgm_classe.php) | CGM de cada débito |
| [`arrematric`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arrematric_classe.php) | Matrícula de cada débito |
| [`arreinscr`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arreinscr_classe.php) | Inscrição municipal de cada débito |
| [`recibo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_recibo_classe.php) | Recibos avulsos |
| [`recibopaga`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_recibopaga_classe.php) | Débitos de cada recibo |
| [`recibounica`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_recibounica_classe.php) | Parcelas únicas com desconto |
| [`cadtipoparc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cadtipoparc_classe.php) | Regras de parcelamento |
| [`tipoparc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_tipoparc_classe.php) | Faixas de parcelas e descontos da regra |
| [`termo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_termo_classe.php) | Parcelamentos |
| [`termodiv`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_termodiv_classe.php) | Dívidas de cada parcelamento |
| [`abatimento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_abatimento_classe.php) | Pagamentos parciais, descontos e créditos |
| [`abatimentoutilizacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_abatimentoutilizacao_classe.php) | Uso dos créditos |
| [`regracompensacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_regracompensacao_classe.php) | Regras de compensação |
| [`suspensao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_suspensao_classe.php) | Suspensões |
| [`arresusp`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_arresusp_classe.php) | Débitos suspensos |
| [`cancdebitos`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cancdebitos_classe.php) | Pedidos de cancelamento |
| [`cancdebitosproc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cancdebitosproc_classe.php) | Cancelamentos processados |
| [`declaracaoquitacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_declaracaoquitacao_classe.php) | Declarações de quitação |
| [`numpref`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_numpref_classe.php) | Parâmetros da arrecadação por exercício |

## Ligação com outros módulos

- **[Cadastro imobiliário e IPTU](iptu.md) e [ISSQN](issqn.md):** geram débitos.
- **[Dívida ativa](divida-ativa.md):** recebe os débitos inscritos.
- **[Tesouraria](tesouraria.md):** registra o pagamento e faz a baixa bancária.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
- Cobrança registrada e boletos.
