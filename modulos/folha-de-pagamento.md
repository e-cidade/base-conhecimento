# Folha de pagamento

Calcula a remuneração dos servidores, fecha a folha do mês e gera empenhos, arquivos bancários e declarações. Os dados funcionais vêm do [cadastro de servidores](servidores.md).

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 28/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar rubricas, bases e tabelas de previdência e IRRF | [`pes1_rhrubricas001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhrubricas001.php), [`pes1_rhbases001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhbases001.php), [`pes1_inssirf001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_inssirf001.php) |
| Definir os parâmetros da folha | [`pes1_cfpess001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_cfpess001.php) |
| Lançar rubricas no ponto, por servidor ou em lote | [`pes1_pontofx001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_pontofx001.php), [`pes4_manutencaolotesinicio001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_manutencaolotesinicio001.php) |
| Inicializar o ponto do mês | [`pes4_inicializaponto001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_inicializaponto001.php) |
| Calcular a folha | [`pes4_gerafolha001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_gerafolha001.php) |
| Processar o 13º salário | [`pes4_manut13o001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_manut13o001.php) |
| Abrir e fechar folhas complementares e suplementares | [`pes4_aberturacomplementar001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_aberturacomplementar001.php), [`pes4_fechamentocomplementar001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_fechamentocomplementar001.php), [`pes4_aberturasuplementar001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_aberturasuplementar001.php), [`pes4_fechamentosuplementar001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_fechamentosuplementar001.php) |
| Fechar a folha de salário ou cancelar o fechamento | [`pes4_fechamentosalario001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_fechamentosalario001.php), [`pes4_cancelafechamentosalario001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_cancelafechamentosalario001.php) |
| Gerar e anular empenhos da folha | [`pes1_rhgeraempfolha001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhgeraempfolha001.php), [`pes4_rhanulaempenhofolha001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_rhanulaempenhofolha001.php) |
| Gerar os dados do pagamento bancário | [`pes4_rhgeracaofolha001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_rhgeracaofolha001.php) |
| Suspender o pagamento de um servidor | [`pes1_rhsuspensaopag001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_rhsuspensaopag001.php) |
| Fechar o mês e abrir a competência seguinte | [`pes1_virafolha001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_virafolha001.php) |
| Consultar o ponto e o cálculo do servidor | [`pes3_consponto001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes3_consponto001.php), [`pes3_gerfinanc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes3_gerfinanc001.php) |
| Gerar SEFIP, RAIS e DIRF | [`pes1_gerasefip001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes1_gerasefip001.php), [`pes4_gerarais001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_gerarais001.php), [`pes4_geradirfnovo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_geradirfnovo001.php) |

## Como funciona

1. O **ponto fixo** guarda as rubricas que se repetem todo mês. A inicialização prepara o ponto do mês. Aqui, "ponto" é a lista de rubricas do servidor, não o registro de frequência.
2. O **cálculo** transforma o ponto em valores. Cada tipo de folha tem uma tabela de ponto e uma de cálculo:

| Folha | Ponto | Cálculo |
| --- | --- | --- |
| Salário | `pontofs` | `gerfsal` |
| Complementar | `pontocom` | `gerfcom` |
| Férias | `pontofe` | `gerffer` |
| 13º salário | `pontof13` | `gerfs13` |
| Rescisão | `pontofr` | `gerfres` |
| Adiantamento | `pontofa` | `gerfadi` |

3. As folhas são **fechadas**. A complementar vem antes do fechamento do salário, e a suplementar, depois.
4. A folha é **empenhada** e paga.
5. O **fechamento do mês** copia os cadastros para a competência seguinte.

## Regras que o código aplica

### Abertura e fechamento

Estas telas só funcionam com a estrutura suplementar ativada nos parâmetros.

- Folha complementar só pode ser aberta com o ponto inicializado, a folha de salário aberta e nenhuma outra complementar aberta ([`pes4_aberturacomplementar001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_aberturacomplementar001.php#L150)).
- Folha suplementar só pode ser aberta depois do fechamento do salário ([`pes4_aberturasuplementar001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_aberturasuplementar001.php#L154)).
- A folha de salário não fecha se houver complementar aberta ou se o ponto estiver vazio ([`fechar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/pessoal/folhapagamento/FolhaPagamentoSalario.model.php#L114)).
- O fechamento do salário não pode ser cancelado se já existir folha suplementar ([`cancelarFechamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/pessoal/folhapagamento/FolhaPagamentoSalario.model.php#L173)).
- Folha com empenho gerado não pode ter o fechamento cancelado ([`verificarEmpenho`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/pessoal/FolhaPagamento.model.php#L933)).

### Cálculo e ponto

- Com o controle de custos ativo, a folha não pode ser recalculada depois que a planilha de custos do mês é processada ([`pes4_gerafolha002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_gerafolha002.php#L102)).
- Valores negativos e insuficiência de saldo (rubrica R928) geram aviso, mas não impedem o cálculo ([`pes4_gerafolha002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_gerafolha002.php#L418)).
- Lote de rubricas vazio ou já confirmado não pode ser confirmado ([`confirmarLote`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/pessoal/LoteRegistrosPonto.model.php#L352)).

### Pagamento e fechamento do mês

- A geração do pagamento só inclui servidores com saldo a receber. Os demais saem em um relatório de inconsistências ([`pes4_rhgeracaofolha.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_rhgeracaofolha.RPC.php#L153)).
- O fechamento do mês avisa se houver lotes não processados, mas permite continuar ([`db_frmvirafolha.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/forms/db_frmvirafolha.php#L130)).
- O fechamento do mês não pode ser cancelado se a competência atual já tiver empenhos da folha ([`db_virafolha.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/dbforms/db_virafolha.php#L252)).

## Ponto a testar

Pela leitura do código, este trecho pode falhar. Isso não foi testado.

- **Erro ao fechar a folha complementar.** A tela usa `getMessage` sem parênteses ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/pessoal/pes4_fechamentocomplementar001.php#L82)). Se o fechamento falhar, a mensagem deve aparecer vazia, sem dizer o motivo.

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`cfpess`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cfpess_classe.php) | Parâmetros da folha por competência |
| [`rhrubricas`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhrubricas_classe.php) | Rubricas |
| [`rhbases`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhbases_classe.php) | Bases de cálculo |
| [`inssirf`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_inssirf_classe.php) | Tabelas de previdência e IRRF |
| [`selecao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_selecao_classe.php) | Seleções de servidores usadas nos filtros |
| [`pontofx`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pontofx_classe.php) | Ponto fixo |
| [`pontofs`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pontofs_classe.php) | Ponto do salário |
| [`pontocom`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pontocom_classe.php) | Ponto da complementar |
| [`pontofe`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pontofe_classe.php) | Ponto de férias |
| [`pontof13`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pontof13_classe.php) | Ponto do 13º |
| [`pontofr`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pontofr_classe.php) | Ponto da rescisão |
| [`pontofa`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pontofa_classe.php) | Ponto do adiantamento |
| [`gerfsal`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_gerfsal_classe.php) | Cálculo do salário |
| [`gerfcom`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_gerfcom_classe.php) | Cálculo da complementar |
| [`gerffer`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_gerffer_classe.php) | Cálculo de férias |
| [`gerfs13`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_gerfs13_classe.php) | Cálculo do 13º |
| [`gerfres`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_gerfres_classe.php) | Cálculo da rescisão |
| [`gerfadi`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_gerfadi_classe.php) | Cálculo do adiantamento |
| [`rhfolhapagamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhfolhapagamento_classe.php) | Folhas abertas e fechadas |
| [`rhhistoricoponto`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhhistoricoponto_classe.php) | Histórico do ponto de cada folha |
| [`rhhistoricocalculo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhhistoricocalculo_classe.php) | Histórico do cálculo de cada folha |
| [`loteregistroponto`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_loteregistroponto_classe.php) | Lotes de rubricas |
| [`pensao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pensao_classe.php) | Pensões alimentícias |
| [`rhpesbanco`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhpesbanco_classe.php) | Conta bancária do servidor |
| [`rhsuspensaopag`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhsuspensaopag_classe.php) | Suspensões de pagamento |
| [`rhgeracaofolha`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhgeracaofolha_classe.php) | Gerações do pagamento bancário |
| [`rhgeracaofolhareg`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhgeracaofolhareg_classe.php) | Servidores e valores de cada geração |
| [`rhempenhofolha`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhempenhofolha_classe.php) | Dados da folha para empenho |
| [`rhempenhofolhaempenho`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhempenhofolhaempenho_classe.php) | Empenhos gerados |
| [`rhslipfolha`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_rhslipfolha_classe.php) | Slips da folha |

## Ligação com outros módulos

- **[Cadastro de servidores](servidores.md):** fornece os dados funcionais, as férias e as rescisões.
- **[Empenho](empenho.md):** recebe os empenhos da folha.
- **[Tesouraria](tesouraria.md):** registra os slips e os pagamentos.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
- Fórmulas das rubricas e cálculo de previdência e IRRF.
- Envio de eventos ao eSocial.
