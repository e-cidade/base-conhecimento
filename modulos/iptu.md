# Cadastro imobiliário e IPTU

Cuida do cadastro de lotes, imóveis, construções e proprietários, e do cálculo e da emissão do IPTU e das taxas cobradas com ele.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 25/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar setores, zonas, ruas e faces de quadra | [`cad1_setor001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_setor001.php), [`cad1_zonas001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_zonas001.php), [`cad1_ruas001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_ruas001.php), [`cad1_face001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_face001.php) |
| Cadastrar lotes, matrículas e construções | [`cad1_lote001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_lote001.php), [`cad1_iptubase001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptubase001.php), [`cad4_iptuconstr001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_iptuconstr001.php) |
| Cadastrar grupos de características e características | [`cad1_cargrup001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_cargrup001.php), [`cad1_caracter001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_caracter001.php) |
| Informar outros proprietários e promitentes | [`cad4_propri001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_propri001.php), [`cad4_promitente001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_promitente001.php) |
| Averbar a troca de proprietário ou promitente | [`cad4_averbacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_averbacao001.php) |
| Registrar demolição e habite-se | [`cad1_iptuconstrdemo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptuconstrdemo001.php), [`cad1_iptuconstrhabite001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptuconstrhabite001.php) |
| Definir os parâmetros do IPTU | [`cad1_cfiptu002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_cfiptu002.php) |
| Cadastrar taxas e seus valores por exercício | [`cad1_iptucadtaxa001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptucadtaxa001.php), [`cad1_iptucadtaxaexe001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptucadtaxaexe001.php) |
| Cadastrar tipos de isenção e lançar isenções | [`cad1_tipoisen001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_tipoisen001.php), [`cad4_iptuisen001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_iptuisen001.php) |
| Calcular o IPTU de uma matrícula ou de todas | [`cad4_calciptu.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_calciptu.php), [`cad4_calciptugeral.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_calciptugeral.php) |
| Gerar parcela única com desconto | [`cad4_calculaunica.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_calculaunica.php), [`cad4_calcunicaparcial.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_calcunicaparcial.php) |
| Emitir carnês e definir quem não recebe | [`cad4_emiteiptu.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_emiteiptu.php), [`cad1_iptunaogeracarne001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptunaogeracarne001.php) |
| Excluir um cálculo | [`cad4_excluicalciptu.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_excluicalciptu.php) |
| Baixar uma matrícula | [`cad1_iptubaixa001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptubaixa001.php) |
| Consultar o cadastro | [`cad3_conscadastro_001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad3_conscadastro_001.php) |

## Como funciona o cálculo

1. A tela chama a função do banco `fc_calculoiptu`.
2. Essa função lê nos parâmetros do exercício qual é a **função de cálculo do município** e a executa ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/v2.3.32/pos_v2.3.32.sql#L6319)). Por isso, alíquotas e fórmulas de valor venal mudam de um município para outro.
3. O resultado fica gravado por matrícula e exercício, e as parcelas entram nos débitos.

O repositório traz funções de cálculo de alguns municípios. Elas não servem como regra geral.

## Regras que o código aplica

As regras do cálculo abaixo foram lidas nos scripts de atualização do banco (`db/v2.3.32` a `db/v2.3.38`). A função do município pode mudá-las, e a versão instalada pode ser outra.

### Cálculo

- Sem parâmetros cadastrados para o exercício, não há cálculo ([`fc_calculoiptu`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/v2.3.32/pos_v2.3.32.sql#L6324)).
- Matrícula baixada ou lote com área zerada não é calculado ([`fc_iptu_verificaparametros`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/v2.3.35/pos_v2.3.35.sql#L7156)).
- Não recalcula se o IPTU do exercício já foi para a dívida ativa, se já foi todo pago ou se tem parcela cancelada e nenhuma paga ([`fc_iptu_verificacalculo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/v2.3.32/pos_v2.3.32.sql#L8269)).
- Também não recalcula se houver pagamento parcial ([`fc_iptu_gerafinanceiro`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/v2.3.38/pos_v2.3.38.sql#L7317)).
- Se a parcela ficar abaixo do valor mínimo do cadastro de vencimentos, o número de parcelas diminui ([`fc_iptu_gerafinanceiro`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/v2.3.38/pos_v2.3.38.sql#L7513)).
- Isenção com tipo 1 (imune) não gera débito ([`fc_iptu_gerafinanceiro`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/v2.3.38/pos_v2.3.38.sql#L7432)).

### Isenção, averbação e baixa

- A isenção vale por exercício: o sistema grava um registro para cada ano do período ([`cad4_iptuisen002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_iptuisen002.php#L137)). Sem data final, ele assume 50 anos ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_iptuisen002.php#L102)).
- O tipo de averbação precisa ter uma regra configurada ([`cad1_averbacao004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_averbacao004.php#L85)). A regra 1 troca os proprietários; a regra 2 troca os promitentes ([`cad4_averbacao002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_averbacao002.php#L80)).
- Na regra 1, as dívidas ativas da matrícula passam para o novo proprietário principal ([`cad4_averbacao002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_averbacao002.php#L185)).
- Matrícula baixada não pode ser averbada ([`cad1_averbacao004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_averbacao004.php#L207)).
- Se houver débitos, a averbação pede confirmação ([`cad1_averbacao004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_averbacao004.php#L249)).
- A baixa da matrícula só é barrada por débito ajuizado em um município, cujo código está fixo na tela ([`cad1_iptubaixa001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptubaixa001.php#L54)).

### Construção e exclusão do cálculo

- A área demolida precisa ser menor que a área da construção e é descontada dela ([conferência na tela](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptuconstrdemo001.php#L169) e [gravação](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad1_iptuconstrdemo001.php#L103)).
- O cálculo não pode ser excluído se foi para a dívida ativa ou se tem parcela paga, cancelada ou com pagamento parcial ([`cad4_excluicalciptu.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/cadastro/cad4_excluicalciptu.php#L101)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`setor`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_setor_classe.php) | Setores |
| [`zonas`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_zonas_classe.php) | Zonas |
| [`ruas`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_ruas_classe.php) | Logradouros |
| [`face`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_face_classe.php) | Faces de quadra, com o valor do m² |
| [`lote`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_lote_classe.php) | Lotes: setor, quadra, área e zona |
| [`testada`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_testada_classe.php) | Testadas do lote |
| [`carlote`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_carlote_classe.php) | Características do lote |
| [`iptubase`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptubase_classe.php) | Matrículas dos imóveis |
| [`iptuconstr`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptuconstr_classe.php) | Construções da matrícula |
| [`carconstr`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_carconstr_classe.php) | Características da construção |
| [`iptuconstrdemo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptuconstrdemo_classe.php) | Demolições |
| [`iptuconstrhabite`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptuconstrhabite_classe.php) | Habite-se |
| [`propri`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_propri_classe.php) | Outros proprietários |
| [`promitente`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_promitente_classe.php) | Promitentes |
| [`averbacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_averbacao_classe.php) | Averbações |
| [`iptubaixa`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptubaixa_classe.php) | Baixas de matrícula |
| [`cfiptu`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cfiptu_classe.php) | Parâmetros do IPTU por exercício |
| [`iptucadtaxaexe`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptucadtaxaexe_classe.php) | Taxas por exercício |
| [`tipoisen`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_tipoisen_classe.php) | Tipos de isenção |
| [`iptuisen`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptuisen_classe.php) | Isenções |
| [`isenexe`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_isenexe_classe.php) | Exercícios de cada isenção |
| [`iptucalc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptucalc_classe.php) | Resultado do cálculo: áreas, valor venal e alíquota |
| [`iptucale`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptucale_classe.php) | Valor venal de cada construção |
| [`iptucalv`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptucalv_classe.php) | Valores calculados por receita |
| [`iptunump`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptunump_classe.php) | Código de arrecadação (numpre) por matrícula e exercício |
| [`iptucalclog`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptucalclog_classe.php) | Execuções do cálculo |
| [`iptucalclogmat`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_iptucalclogmat_classe.php) | Resultado de cada matrícula na execução |

## Ligação com outros módulos

- **[Protocolo e CGM](protocolo.md):** proprietários e promitentes vêm do CGM. Isenção, averbação e baixa podem indicar um processo.
- **[Tesouraria](tesouraria.md):** recebe os pagamentos dos carnês.
- **[ISSQN e alvará](issqn.md):** a inscrição municipal pode ser ligada a uma matrícula.
- **Dívida ativa:** recebe o IPTU não pago. Ainda não tem página.

## Manual

Não há manual específico do IPTU no [acervo comunitário](https://github.com/e-cidade/manuais). Há um [passo a passo de bairros e logradouros](https://github.com/e-cidade/manuais/blob/main/arquivos/Passo-a-passo-para-cadastro-de-usu%C3%A1rios-Bairros-Logradouros.pdf). O conteúdo não foi conferido com esta versão do código.

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
- Fórmulas de cálculo de cada município.
