# Contratos

Controla os contratos do município, da inclusão à rescisão: itens, garantias, aditivos, apostilamentos, execução e autorizações de empenho. No código e nas telas, o contrato se chama **acordo**.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 23/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar grupos e numeração, comissões, garantias e penalidades | [`aco1_acordogrupo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco1_acordogrupo001.php), [`aco1_acordocomissao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco1_acordocomissao001.php), [`aco1_acordogarantia001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco1_acordogarantia001.php), [`aco1_acordopenalidade001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco1_acordopenalidade001.php) |
| Incluir contrato, com itens, garantias, penalidades e documentos | [`aco1_acordo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco1_acordo001.php) |
| Assinar | [`aco4_assinaturacontratosinclusao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco4_assinaturacontratosinclusao001.php) |
| Homologar (tela "Finalizar Acordo") | [`aco4_homologacaoinclusao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco4_homologacaoinclusao001.php) |
| Aditar: prazo, quantidade e valor, reequilíbrio, renovação ou outros | [`ac04_aditaprazo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_aditaprazo001.php), [`ac04_aditaquanitdades001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_aditaquanitdades001.php), [`ac04_aditavigencia001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_aditavigencia001.php), [`ac04_aditarenovacao.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_aditarenovacao.php), [`ac04_aditaoutros.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_aditaoutros.php) |
| Excluir aditivo | [`ac04_excluiaditamento.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_excluiaditamento.php) |
| Gerar e cancelar autorizações de empenho | [`ac04_geraautorizacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_geraautorizacao001.php), [`ac04_cancelaautorizacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_cancelaautorizacao001.php) |
| Alterar dotação | [`ac04_alteradotacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_alteradotacao001.php) |
| Registrar execução dos itens | [`ac04_movimentacaomanual001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_movimentacaomanual001.php) |
| Paralisar e reativar | [`aco4_acordoparalisacao.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco4_acordoparalisacao.php), [`aco4_acordoreativacao.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco4_acordoreativacao.php) |
| Rescindir e anular | [`aco4_recisaocontratosinclusao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco4_recisaocontratosinclusao001.php), [`aco4_anulacaocontratoinclusao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco4_anulacaocontratoinclusao001.php) |
| Publicar contratos e termos no PNCP | [`aco1_pncppublicacaocontrato001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco1_pncppublicacaocontrato001.php), [`aco1_pncppublicacaotermos001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco1_pncppublicacaotermos001.php) |
| Imprimir o contrato e emitir o rol | [`aco2_impressaoacordo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/aco2_impressaoacordo001.php), [`ac16_relatoriorolcontratos.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac16_relatoriorolcontratos.php) |

Apesar do nome, `ac04_aditavigencia001.php` abre o aditivo de reequilíbrio. O de prazo é `ac04_aditaprazo001.php`.

## Regras que o código aplica

### Situação

- As situações são ativo, rescindido, cancelado, homologado e paralisado ([`Acordo.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/Acordo.model.php#L46)).
- Só um contrato ainda não homologado, na situação ativo, pode ser excluído ([`remover`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/Acordo.model.php#L4060)).
- A tela de autorizações de empenho só lista contratos homologados ([`ac04_geraautorizacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/acordo/ac04_geraautorizacao001.php#L448)).
- Um contrato com autorização de empenho não anulada não pode ser anulado ([`AcordoAnulacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/AcordoAnulacao.model.php#L93)).
- Só é possível reativar um contrato cuja última paralisação ainda esteja aberta ([`reativar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/Acordo.model.php#L4366)).

### Numeração

- O grupo do contrato precisa ter numeração cadastrada; sem ela, a inclusão é interrompida ([`Acordo.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/Acordo.model.php#L2015)).
- O número do aditivo não pode se repetir no mesmo contrato ([`validaNumeroAditamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/Acordo.model.php#L4471)). O do apostilamento também não ([`validaNumeroApostilamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/Acordo.model.php#L4493)).

### Aditivos e apostilamentos

- Cada aditivo cria uma nova posição do contrato; as anteriores ficam guardadas ([`aditar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/Acordo.model.php#L3525)).
- Um apostilamento com autorização ou empenho vinculado não pode ser alterado ([`ValidaAlteracaoApostilamentoCommand.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contrato/apostilamento/Command/ValidaAlteracaoApostilamentoCommand.model.php)).
- A data do apostilamento não pode ser anterior à assinatura do contrato. Se o período patrimonial já foi encerrado, é preciso informar uma data de referência posterior ([`ValidaDataApostilamentoCommand.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/contrato/apostilamento/Command/ValidaDataApostilamentoCommand.model.php)). A mensagem cita o SICOM, sistema do TCE de Minas Gerais.

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`acordo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordo_classe.php) | Contrato: número, contratado, datas, valor e situação |
| [`acordogrupo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordogrupo_classe.php) | Grupos, com natureza e tipo |
| [`acordosituacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordosituacao_classe.php) | Situações possíveis |
| [`acordoorigem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordoorigem_classe.php) | Origem do contrato |
| [`acordoposicao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordoposicao_classe.php) | Posições: contrato original, aditivos e apostilamentos |
| [`acordoposicaoaditamento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordoposicaoaditamento_classe.php) | Valor, assinatura e justificativa do aditivo |
| [`acordovigencia`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordovigencia_classe.php) | Vigência de cada posição |
| [`acordoitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordoitem_classe.php) | Itens de cada posição |
| [`acordoitemdotacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordoitemdotacao_classe.php) | Dotações dos itens |
| [`acordoitemexecutado`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordoitemexecutado_classe.php) | Execução dos itens |
| [`acordomovimentacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordomovimentacao_classe.php) | Histórico de movimentações |
| [`acordoparalisacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordoparalisacao_classe.php) | Paralisações, com início e fim |
| [`acordodocumento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordodocumento_classe.php) | Documentos anexados |
| [`acordocomissao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordocomissao_classe.php) | Comissões |
| [`acordopcprocitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordopcprocitem_classe.php) | Ligação com o item do processo de compras |
| [`acordoliclicitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordoliclicitem_classe.php) | Ligação com o item da licitação |
| [`acordoempautoriza`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acordoempautoriza_classe.php) | Autorizações de empenho do contrato |
| [`empempenhocontrato`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_empempenhocontrato_classe.php) | Empenhos do contrato |
| [`acocontratopncp`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_acocontratopncp_classe.php) | Número de controle e situação no PNCP |

## Ligação com outros módulos

- **[Compras](compras.md) e [Licitações](licitacoes.md):** são origens possíveis do contrato, que também pode ser manual ou vir de empenho.
- **[Empenho](empenho.md):** o contrato gera autorizações e guarda os empenhos vinculados.
- **Contabilidade:** o RPC dos apostilamentos fica em [`con4_contratoapostilamento.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/contabilidade/con4_contratoapostilamento.RPC.php), fora da pasta `acordo`.
- **PNCP:** publicação de contratos e termos.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
