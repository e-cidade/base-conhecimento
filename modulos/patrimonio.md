# Patrimônio

Controla os bens do município: cadastro, localização, transferência, inventário, depreciação e baixa.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 23/12/2026. As telas não foram executadas. Regras com o link "mensagem do sistema" foram deduzidas do aviso exibido, sem conferir toda a validação. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar bens, um a um ou em lote | [`pat1_bens001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat1_bens001.php), [`pat1_bensglobal001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat1_bensglobal001.php) |
| Transferir entre departamentos | [`pat1_benstransf001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat1_benstransf001.php), [`pat1_benstransfconf001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat1_benstransfconf001.php) |
| Abrir, conferir e processar inventário | [`pat1_inventario001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat1_inventario001.php), [`pat4_inventariomanutencao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat4_inventariomanutencao001.php), [`pat4_inventarioprocessamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat4_inventarioprocessamento001.php) |
| Processar a depreciação mensal | [`pat1_processamentodepreciacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat1_processamentodepreciacao001.php) |
| Baixar bens | [`pat1_bensbaix001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat1_bensbaix001.php), [`pat4_baixarbemLote001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat4_baixarbemLote001.php) |
| Imprimir etiquetas | [`pat4_imprimeetiqueta001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat4_imprimeetiqueta001.php) |
| Emitir termos de responsabilidade e de guarda | [`pat2_bensdepto001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat2_bensdepto001.php), [`pat2_termoguarda001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat2_termoguarda001.php) |
| Controlar apólices de seguro | [`pat1_apolice001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/patrimonio/pat1_apolice001.php) |

## Regras que o código aplica

### Cadastro

- Placa, fornecedor e classificação são obrigatórios ([`salvar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/patrimonio/Bem.model.php#L805)).
- O valor residual não pode ser maior que o de aquisição ([mensagem do sistema](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/mensagens/patrimonial/patrimonio/db_frm_bensnovo.json)).

### Depreciação

- Na quota constante, o valor mensal é `(aquisição − residual) ÷ (vida útil em anos × 12)`, truncado em duas casas ([`FormulaCalculoQuotaConstante.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/patrimonio/depreciacao/FormulaCalculoQuotaConstante.model.php)).
- Há também soma dos dígitos, Receita Federal, sem cálculo, manual e personalizada ([`FormulaCalculo.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/patrimonio/depreciacao/FormulaCalculo.model.php)).
- Um mês só pode ser cancelado se não houver outro processado depois dele ([mensagem do sistema](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/mensagens/patrimonial/patrimonio/PlanilhaCalculo.json)).
- O processamento para se houver bem sem depreciação configurada ([mensagem do sistema](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/mensagens/patrimonial/patrimonio/pat4_processamentodepreciacao.json)).

### Inventário

- Processar o inventário registra o histórico de cada bem e faz a transferência automática quando o departamento mudou ([`processarReavaliacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/patrimonio/Inventario.model.php#L148)).
- Não é possível desprocessar se algum bem teve movimentação financeira depois do processamento ([mensagem do sistema](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/mensagens/patrimonial/patrimonio/Inventario.json)).

### Baixa

- Motivo e data são obrigatórios, e um bem já baixado não pode ser baixado de novo ([`baixar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/patrimonio/Bem.model.php#L1104)).
- O motivo da baixa precisa ter regra no documento contábil 701 do exercício. Sem ela, aparece "Sem regras definidas no Doc. 701" ([`baixar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/patrimonio/Bem.model.php#L1104)).
- Se o bem estiver em uma nota fiscal não liquidada, todos os bens da nota precisam ser baixados juntos ([mensagem do sistema](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/mensagens/patrimonial/patrimonio/db_frmbembaixa.json)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`bens`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_bens_classe.php) | Cadastro do bem: placa, valor, data de aquisição, departamento |
| [`clabens`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_clabens_classe.php) | Classificação, com vida útil e tipo de depreciação |
| [`bensplaca`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_bensplaca_classe.php) | Placas do bem |
| [`bensdiv`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_bensdiv_classe.php) | Divisão do departamento em que o bem está |
| [`benstransf`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_benstransf_classe.php) | Transferências |
| [`benstransfcodigo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_benstransfcodigo_classe.php) | Bens de cada transferência |
| [`histbem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_histbem_classe.php) | Histórico de situação e localização |
| [`inventario`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_inventario_classe.php) | Inventários, com período e situação |
| [`inventariobem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_inventariobem_classe.php) | Bens de cada inventário e valores apurados |
| [`bensdepreciacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_bensdepreciacao_classe.php) | Vida útil, valor atual e valor residual |
| [`benshistoricocalculo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_benshistoricocalculo_classe.php) | Processamentos mensais da depreciação |
| [`bensbaix`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_bensbaix_classe.php) | Baixas, com data, motivo e destino |
| [`bensempnotaitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_bensempnotaitem_classe.php) | Ligação do bem com o item da nota de empenho |

## Ligação com outros módulos

- **Empenho:** o bem pode nascer de um item de nota fiscal.
- **Contabilidade:** depreciação, inventário e baixa podem gerar lançamentos.
- **Protocolo:** fornecedores vêm do [cadastro geral (CGM)](protocolo.md).

## Manual

[Manual_Patrimonio.pdf](https://github.com/e-cidade/manuais/blob/main/arquivos/Manual_Patrimonio.pdf), no acervo comunitário. O conteúdo não foi conferido com esta versão do código.

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
