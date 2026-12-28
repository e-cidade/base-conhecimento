# Cadastro de servidores

Cuida da vida funcional do servidor: admissão, cargo, lotação, dependentes, afastamentos, férias e rescisão. Os dados daqui alimentam a [folha de pagamento](folha-de-pagamento.md).

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 28/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar o servidor e os dados funcionais | [`pes1_rhpessoal001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhpessoal001.php), [`pes1_rhpessoalmov001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhpessoalmov001.php) |
| Cadastrar dependentes | [`pes1_cadastroDependentes001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_cadastroDependentes001.php) |
| Cadastrar cargos, funções, lotações e padrões salariais | [`pes1_rhfuncao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhfuncao001.php), [`pes1_rhcargo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhcargo001.php), [`pes1_rhlota001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhlota001.php), [`pes1_padroes001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_padroes001.php) |
| Cadastrar vínculos e regimes | [`pes1_rhregime001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhregime001.php), [`pes1_rhcadregime001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhcadregime001.php) |
| Lançar assentamentos e portarias | [`rec1_assenta001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/recursoshumanos/rec1_assenta001.php), [`rec1_portaria001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/recursoshumanos/rec1_portaria001.php) |
| Lançar afastamentos | [`pes1_afasta001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_afasta001.php) |
| Controlar períodos aquisitivos e escala de férias | [`pes1_periodoaquisitivo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_periodoaquisitivo001.php), [`pes1_escalaferias001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_escalaferias001.php), [`pes4_processarescalaferias001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_processarescalaferias001.php) |
| Lançar rescisões, individuais ou em lote | [`pes4_rhpesrescis001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_rhpesrescis001.php), [`pes4_rhpesrescislote001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_rhpesrescislote001.php) |
| Cadastrar concursos e avaliar o estágio probatório | [`rec1_concur001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/recursoshumanos/rec1_concur001.php), [`rec1_rhestagio001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/recursoshumanos/rec1_rhestagio001.php) |
| Tratar o ponto eletrônico e encerrar a efetividade | [`rec4_pontoeletronicomanutencao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/recursoshumanos/rec4_pontoeletronicomanutencao001.php), [`rec4_encerramentoefetividade001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/recursoshumanos/rec4_encerramentoefetividade001.php) |
| Consultar o servidor | [`pes3_conspessoal001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes3_conspessoal001.php) |

## Como os dados são guardados

- O cadastro fixo do servidor fica em `rhpessoal`. A chave é a **matrícula**.
- Os dados que mudam, como lotação, salário e vínculo, ficam em `rhpessoalmov`, com um registro por **competência** (mês e ano da folha).
- O fechamento mensal copia esses dados para a competência seguinte. Veja a página da [folha](folha-de-pagamento.md).

Nas tabelas, **cargo** é `rhfuncao` e **função** é `rhcargo`. Os nomes parecem trocados, mas é assim que o sistema os descreve.

## Regras que o código aplica

### Cadastro

- Servidor estrangeiro precisa ter o ano de chegada ao Brasil ([`pes1_rhpessoal004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhpessoal004.php#L84)).
- Contrato emergencial precisa de data de término, posterior à admissão ([`pes1_rhpessoal004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhpessoal004.php#L198)).
- A tela de dados funcionais exige pelo menos 30 dias de férias por período ([`db_frmrhpessoalmov.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/forms/db_frmrhpessoalmov.php#L1729)).

### Afastamentos e assentamentos

- Não é possível lançar um afastamento se houver outro sem data de retorno na competência ([`pes1_afasta001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_afasta001.php#L85)).
- Assentamento de reajuste salarial não aceita servidor ativo nem com rescisão, e só pode ser lançado uma vez ([`rec1_assenta001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/recursoshumanos/rec1_assenta001.php#L96)).
- Assentamento de substituição precisa começar e terminar no mesmo mês ([`rec1_assenta001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/recursoshumanos/rec1_assenta001.php#L188)).

### Férias

- Dois períodos de gozo do mesmo período aquisitivo não podem se sobrepor ([`salvar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/pessoal/ferias/PeriodoGozoFerias.model.php#L479)).
- Processar a escala lança as férias no ponto. Cancelar o processamento também apaga o cálculo de férias do servidor na competência ([`pes4_ferias.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_ferias.RPC.php#L226)).

## Pontos a testar

Pela leitura do código, estes trechos podem falhar. Nada disso foi testado.

- **Afastamento sem data de retorno.** A verificação só procura afastamentos que começam na mesma data ou depois ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_afasta001.php#L96)). Um afastamento iniciado antes e ainda em curso não é encontrado, e os dois podem ficar sobrepostos.
- **Exclusão de rescisões em lote, com seleção inexistente.** O código avisa que não encontrou a seleção, mas não interrompe a execução ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_rhpesrescislote003.php#L74)). Sem outro filtro, a exclusão pode atingir todas as rescisões da competência.
- **Exclusão de rescisões em lote, com erro.** Se uma das exclusões falhar, o código continua, e a mensagem de erro é trocada pela do servidor seguinte ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_rhpesrescislote003.php#L134)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`rhpessoal`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhpessoal_classe.php) | Cadastro fixo do servidor |
| [`rhpessoalmov`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhpessoalmov_classe.php) | Dados funcionais por competência |
| [`rhdepend`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhdepend_classe.php) | Dependentes |
| [`rhfuncao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhfuncao_classe.php) | Cargos |
| [`rhcargo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhcargo_classe.php) | Funções |
| [`rhlota`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhlota_classe.php) | Lotações |
| [`rhpeslocaltrab`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhpeslocaltrab_classe.php) | Locais de trabalho do servidor |
| [`padroes`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_padroes_classe.php) | Padrões salariais por competência |
| [`rhpespadrao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhpespadrao_classe.php) | Padrão de cada servidor |
| [`rhregime`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhregime_classe.php) | Vínculos |
| [`rhcadregime`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhcadregime_classe.php) | Regimes |
| [`rhcontratoemergencial`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhcontratoemergencial_classe.php) | Contratos emergenciais |
| [`assenta`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_assenta_classe.php) | Assentamentos |
| [`tipoasse`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_tipoasse_classe.php) | Tipos de assentamento |
| [`portaria`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_portaria_classe.php) | Portarias |
| [`afasta`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_afasta_classe.php) | Afastamentos por competência |
| [`rhferias`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhferias_classe.php) | Períodos aquisitivos de férias |
| [`rhferiasperiodo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhferiasperiodo_classe.php) | Períodos de gozo |
| [`rhpesrescisao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhpesrescisao_classe.php) | Rescisões |
| [`concur`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_concur_classe.php) | Concursos |
| [`rhestagio`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhestagio_classe.php) | Estágio probatório |

## Ligação com outros módulos

- **[Folha de pagamento](folha-de-pagamento.md):** calcula a remuneração a partir destes dados.
- **[Protocolo](protocolo.md):** mantém o CGM, o cadastro único de pessoas usado pelo servidor.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
- Envio de eventos ao eSocial.
- Avaliação de desempenho, promoções e banco de horas.
