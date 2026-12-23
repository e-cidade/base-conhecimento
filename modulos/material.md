# Material e almoxarifado

Controla o estoque: entrada por ordem de compra, requisição, atendimento, transferência, preço médio e inventário.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 23/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar materiais | [`mat1_matmater001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat1_matmater001.php) |
| Cadastrar almoxarifados e departamentos atendidos | [`mat1_db_almox001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat1_db_almox001.php), [`mat1_db_almoxdepto001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat1_db_almoxdepto001.php) |
| Dar entrada de ordem de compra | [`mat4_entraMaterialNota001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat4_entraMaterialNota001.php), [`mat4_entraMaterialLote001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat4_entraMaterialLote001.php) |
| Requisitar material | [`mat1_matrequi001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat1_matrequi001.php) |
| Atender a requisição | [`mat1_atendrequi001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat1_atendrequi001.php) |
| Devolver material atendido | [`mat1_matdevolve001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat1_matdevolve001.php) |
| Pedir transferência entre almoxarifados | [`mat4_matpedido001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat4_matpedido001.php) |
| Ajustar o preço médio | [`mat4_ajusteprecomedio001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat4_ajusteprecomedio001.php) |
| Consultar material e movimentações | [`mat3_consultamaterial001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat3_consultamaterial001.php) |
| Conferir estoque e ponto de pedido | [`mat2_controleestoque001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat2_controleestoque001.php), [`mat2_relestoqponto001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/materiais/mat2_relestoqponto001.php) |

## Regras que o código aplica

### Requisição e atendimento

- A requisição pode ser atendida em partes, mas o total não passa da quantidade pedida ([`atenderRequisicao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/requisicaoMaterial.model.php#L196)).
- O atendimento não pode ter data e hora anteriores às da requisição ([`atenderRequisicao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/requisicaoMaterial.model.php#L196)).
- O que não foi atendido pode ser anulado, com registro do motivo ([`anularItemRequisicao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/requisicaoMaterial.model.php#L718)).

### Estoque

- Em material com controle de validade, os lotes são listados do vencimento mais próximo ao mais distante. Nos demais, vale a ordem de lançamento ([`getSaldoItens`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/materialestoque.model.php#L221)).
- A transferência exige origem e destino diferentes ([`transferirMaterial`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/materialestoque.model.php#L377)).

### Preço médio

- É guardado por material e departamento, com data e hora. Uma consulta usa o último valor anterior ao momento informado ([`getPrecoMedio`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/materialestoque.model.php#L932)).
- O ajuste manual exige data, valor e motivo ([`ajustaPrecoMedio`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/materialestoque.model.php#L1015)).

### Contabilidade

- O material precisa ter grupo, e o grupo precisa ter contas. Sem isso, a saída que gera lançamento contábil é interrompida ([`processarLancamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/materialestoque.model.php#L1175)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`matmater`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matmater_classe.php) | Cadastro do material: unidade e controle de validade |
| [`materialestoquegrupo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_materialestoquegrupo_classe.php) | Grupos de material |
| [`db_almox`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_db_almox_classe.php) | Almoxarifados |
| [`db_almoxdepto`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_db_almoxdepto_classe.php) | Departamentos atendidos por almoxarifado |
| [`matmaterestoque`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matmaterestoque_classe.php) | Mínimo, máximo, ponto de pedido e localização |
| [`matestoque`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matestoque_classe.php) | Saldo e valor por material e departamento |
| [`matestoqueitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matestoqueitem_classe.php) | Entradas, com a quantidade já atendida |
| [`matestoqueitemlote`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matestoqueitemlote_classe.php) | Lote e validade |
| [`matestoqueini`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matestoqueini_classe.php) | Movimentações: tipo, data, usuário e departamento |
| [`matestoqueinimei`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matestoqueinimei_classe.php) | Quantidade de cada entrada usada na movimentação |
| [`matestoquetipo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matestoquetipo_classe.php) | Tipos de movimentação |
| [`matrequi`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matrequi_classe.php) | Requisições |
| [`matrequiitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matrequiitem_classe.php) | Itens da requisição |
| [`atendrequi`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_atendrequi_classe.php) | Atendimentos |
| [`atendrequiitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_atendrequiitem_classe.php) | Quantidade atendida por item |
| [`matestoquedev`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matestoquedev_classe.php) | Devoluções |
| [`matordem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matordem_classe.php) | Ordens de compra |
| [`matmaterprecomedio`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_matmaterprecomedio_classe.php) | Histórico do preço médio |

## Ligação com outros módulos

- **Compras:** a entrada parte da ordem de compra.
- **Contabilidade:** as saídas podem gerar lançamentos pelas contas do grupo.
- **[Patrimônio](patrimonio.md):** os dois módulos usam a tabela `inventario`; os itens de estoque ficam em [`inventariomaterial`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_inventariomaterial_classe.php).

## Manual

[Manual_Material.pdf](https://github.com/e-cidade/manuais/blob/main/arquivos/Manual_Material.pdf), no acervo comunitário. O conteúdo não foi conferido com esta versão do código.

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
