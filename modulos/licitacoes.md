# Licitações

Conduz a licitação desde o cadastro até a homologação: itens, fornecedores, lances, julgamento, atas e publicação no PNCP.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 23/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

Esta página trata do módulo do sistema. Para encontrar editais e avaliar exigências, veja o [guia de licitações](../licitacoes/README.md).

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar modalidades, comissões e equipe do pregão | [`lic1_cflicita001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_cflicita001.php), [`lic1_liccomissao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_liccomissao001.php), [`lic1_licpregao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_licpregao001.php) |
| Cadastrar a licitação, com itens e lotes | [`lic1_liclicitaaba001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_liclicitaaba001.php) |
| Gerar editais, minutas e atas | [`lic4_geracaoeditais001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic4_geracaoeditais001.php), [`lic4_geracaominuta001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic4_geracaominuta001.php), [`lic4_geracaoatas001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic4_geracaoatas001.php) |
| Registrar parecer | [`lic1_parecerlicitacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_parecerlicitacao001.php) |
| Lançar fornecedores, habilitação e credenciamento | [`lic1_fornec001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_fornec001.php), [`lic1_habilitacaoforn001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_habilitacaoforn001.php), [`lic1_credenciamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_credenciamento001.php) |
| Lançar valores e conduzir a fase de lances | [`lic1_lancavallic001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_lancavallic001.php), [`lic_fasedelance.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic_fasedelance.php) |
| Julgar e emitir o julgamento | [`lic1_pcorcamtroca001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_pcorcamtroca001.php), [`lic2_julgamentolicitacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic2_julgamentolicitacao001.php) |
| Adjudicar e homologar | [`lic_adjudicacaolicitacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic_adjudicacaolicitacao001.php), [`lic1_homologacaoadjudica001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_homologacaoadjudica001.php) |
| Cadastrar ata de registro de preços | [`lic1_licataregaba001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_licataregaba001.php) |
| Revogar ou marcar como deserta, fracassada ou anulada | [`lic4_licrevoga001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic4_licrevoga001.php), [`lic4_situacaolicitacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic4_situacaolicitacao001.php) |
| Trocar fornecedor | [`lic4_trocarfornecedor001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic4_trocarfornecedor001.php) |
| Gerar autorização de empenho | [`lic4_geraaut001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic4_geraaut001.php) |
| Publicar no PNCP: anexos, aviso, resultado, ata e empenho | [`lic1_anexospncp.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_anexospncp.php), [`lic1_pncpavisolicitacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_pncpavisolicitacao001.php), [`lic1_pncpresultadolicitacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_pncpresultadolicitacao001.php), [`lic1_publicacaoatapncp.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_publicacaoatapncp.php), [`lic1_publicacaoempenhopncp.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_publicacaoempenhopncp.php) |
| Consultar licitações | [`lic3_licitacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic3_licitacao001.php) |

A fase de lances também usa código mais novo, em [`JulgamentoController.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/app/Http/Controllers/Modules/Patrimonial/Licitacoes/Procedimentos/JulgamentoPorLance/FaseDeLances/JulgamentoController.php).

## Regras que o código aplica

### Itens e fornecedores

- Depois que há fornecedor lançado, a inclusão e a exclusão de itens em conjunto são recusadas ([`validaExistenciadeFornecedoresnaLicitacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/app/Services/Patrimonial/Licitacao/LiclicitemService.php#L54)).
- Em licitação pela Lei 14.133/2021, com o PNCP ativo nos parâmetros, é preciso ter ao menos um documento em "Anexos Envio PNCP" para lançar fornecedor ([`lic1_fornec002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic1_fornec002.php#L254)).

### Situação

Os códigos vistos no código são 0 (em andamento), 1 (julgada), 2 (revogada), 3 (deserta), 4 (fracassada) e 5 (anulada). A lista completa fica na tabela `licsituacao`.

- Não é possível marcar como deserta uma licitação já julgada, nem como fracassada uma que tenha fornecedor. A segunda regra é diferente do uso comum do termo e merece um teste ([`alterarSituacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/licitacao.model.php#L331)).
- Uma licitação revogada, deserta ou fracassada não pode ser anulada ([`alterarSituacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/licitacao.model.php#L331)).
- A tela de revogação grava a situação sem passar por essas verificações ([`lic4_licrevoga001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/licitacao/lic4_licrevoga001.php#L51)).
- Cada mudança fica registrada com data, hora, usuário e observação (tabela `liclicitasituacao`).

### Limite por modalidade

- O limite de valor só é controlado se a modalidade tiver uma faixa cadastrada para a data do julgamento ([`verificaSaldoModalidade`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/licitacao.model.php#L1352)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`liclicita`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_liclicita_classe.php) | Licitação: número, modalidade, datas e situação |
| [`liclicitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_liclicitem_classe.php) | Itens, ligados aos do processo de compras |
| [`liclicitemlote`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_liclicitemlote_classe.php) | Lotes |
| [`cflicita`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cflicita_classe.php) | Modalidades |
| [`cflicitavalores`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cflicitavalores_classe.php) | Faixas de valor por modalidade e período |
| [`licsituacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_licsituacao_classe.php) | Situações possíveis |
| [`liclicitasituacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_liclicitasituacao_classe.php) | Histórico de situações |
| [`liccomissao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_liccomissao_classe.php) | Comissões, com portaria e validade |
| [`pcorcamfornelic`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcorcamfornelic_classe.php) | Dados do fornecedor na licitação |
| [`habilitacaoforn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_habilitacaoforn_classe.php) | Habilitação e certidões |
| [`credenciamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_credenciamento_classe.php) | Credenciamento por item |
| [`parecerlicitacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_parecerlicitacao_classe.php) | Pareceres |
| [`homologacaoadjudica`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_homologacaoadjudica_classe.php) | Datas de adjudicação e homologação |
| [`itenshomologacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_itenshomologacao_classe.php) | Itens homologados por fornecedor |
| [`licatareg`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_licatareg_classe.php) | Atas de registro de preços |
| [`licataregitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_licataregitem_classe.php) | Itens das atas |
| [`licanexopncp`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_licanexopncp_classe.php) | Anexos para o PNCP |
| [`liccontrolepncp`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_liccontrolepncp_classe.php) | Número de controle e situação no PNCP |

Propostas e julgamento usam as tabelas de orçamento do módulo de [compras](compras.md): `pcorcam`, `pcorcamval` e `pcorcamjulg`.

## Ligação com outros módulos

- **[Compras](compras.md):** os itens vêm do processo de compras.
- **[Contratos](contratos.md):** um contrato pode nascer da licitação.
- **[Empenho](empenho.md):** a autorização pode ser gerada pela licitação.
- **PNCP:** publicação de avisos, resultados, atas e empenhos.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
