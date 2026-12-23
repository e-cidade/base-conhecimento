# Compras

Registra o que cada departamento precisa comprar, reúne os pedidos em processos de compras, compara preços e gera a autorização de empenho.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 23/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar materiais e serviços, grupos e subgrupos | [`com1_pcmater001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_pcmater001.php), [`com1_pcgrupo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_pcgrupo001.php), [`com1_pcsubgrupo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_pcsubgrupo001.php) |
| Cadastrar fornecedores | [`com1_pcforne001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_pcforne001.php) |
| Manter o plano de contratação | [`com_planodecontratacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com_planodecontratacao001.php) |
| Incluir solicitação, com itens e dotações | [`com1_solicitanovo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_solicitanovo001.php), [`com1_solicita001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_solicita001.php) |
| Anular solicitação | [`com4_anularsolicitacaocompras001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com4_anularsolicitacaocompras001.php) |
| Montar o processo de compras | [`com4_processocompra001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com4_processocompra001.php) |
| Cadastrar orçamento e lançar valores | [`com1_orcamento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_orcamento001.php), [`com1_orcamlancval001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_orcamlancval001.php) |
| Emitir o mapa das propostas | [`com2_mapaorc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com2_mapaorc001.php) |
| Gerar autorização de empenho | [`com1_geraautorizacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_geraautorizacao001.php) |
| Registro de preços: abertura, estimativa, compilação e vigência | [`com4_aberturaregistro001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com4_aberturaregistro001.php), [`com4_estimativaregistro001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com4_estimativaregistro001.php), [`com4_registroprecocompilacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com4_registroprecocompilacao001.php), [`com4_vigenciaregistropreco001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com4_vigenciaregistropreco001.php) |
| Publicar dispensa por valor no PNCP | [`com1_pncpdispensaporvalor001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_pncpdispensaporvalor001.php) |
| Consultar solicitações e ordens de compra | [`com3_conssolicitacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com3_conssolicitacao001.php), [`com3_ordemdecompra001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com3_ordemdecompra001.php) |

## Regras que o código aplica

### Solicitação

- A tela de alteração recusa uma solicitação que já está em processo de compras ([`com1_solicita005.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_solicita005.php#L116)).
- Para anular, o motivo é obrigatório. A anulação é recusada se houver autorização de empenho não anulada ou item em licitação ([`anular`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/solicitacaocompras.model.php#L1424)).
- Anular a solicitação também remove as reservas de saldo dela ([`removerReservaSaldo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/solicitacaocompras.model.php#L1473)).

### Processo de compras e autorização

- O formulário sem PNCP não abre para alteração um processo que já tenha licitação ou orçamento ([`db_frmprocessocompra.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/forms/db_frmprocessocompra.php#L330)).
- Só entram na autorização os itens com vencedor no orçamento, isto é, com pontuação 1 no julgamento ([`ProcessoCompras.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/ProcessoCompras.model.php#L716)).
- Ao gerar a autorização, o valor é descontado da reserva de saldo da solicitação ([`gerarAutorizacoes`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/ProcessoCompras.model.php#L954)).

### Registro de preços

- No registro de preços por valor, cada departamento pode ter só uma estimativa não anulada por abertura ([`com4_manifestarinteresseregistroprecoporvalor.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com4_manifestarinteresseregistroprecoporvalor.RPC.php#L71)).

### Fornecedor em débito

- Um parâmetro define o que fazer com fornecedor em débito: permitir sem avisar, permitir com aviso ou não permitir ([`db_frmpcparam.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/forms/db_frmpcparam.php#L382)).
- A verificação vale para solicitação, processo de compras e autorização de empenho. É possível liberar um fornecedor pela tela [`com1_liberafornecedor001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/compras/com1_liberafornecedor001.php) ([`verificaBloqueioFornecedor`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/fornecedor.model.php#L87)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`solicita`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_solicita_classe.php) | Solicitação: data, departamento, resumo e tipo |
| [`solicitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_solicitem_classe.php) | Itens da solicitação: quantidade e valor estimado |
| [`pcdotac`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcdotac_classe.php) | Dotações de cada item |
| [`solicitaanulada`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_solicitaanulada_classe.php) | Anulações, com motivo |
| [`solicitavinculo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_solicitavinculo_classe.php) | Ligação entre solicitação principal e vinculada |
| [`pcproc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcproc_classe.php) | Processo de compras: data, situação e critério de adjudicação |
| [`pcprocitem`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcprocitem_classe.php) | Itens do processo, ligados aos da solicitação |
| [`pcorcam`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcorcam_classe.php) | Orçamento: prazo de entrega e validade |
| [`pcorcamforne`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcorcamforne_classe.php) | Fornecedores do orçamento |
| [`pcorcamval`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcorcamval_classe.php) | Valores cotados por fornecedor e item |
| [`pcorcamjulg`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcorcamjulg_classe.php) | Resultado do julgamento, por pontuação |
| [`pcmater`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcmater_classe.php) | Materiais e serviços |
| [`pcsubgrupo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcsubgrupo_classe.php) | Subgrupos de materiais |
| [`pcforne`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_pcforne_classe.php) | Fornecedores |
| [`liberafornecedor`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_liberafornecedor_classe.php) | Liberações de fornecedor em débito, com período |
| [`solicitaregistropreco`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_solicitaregistropreco_classe.php) | Vigência e forma de controle do registro de preços |

## Ligação com outros módulos

- **[Licitações](licitacoes.md):** a licitação usa os itens do processo de compras.
- **[Contratos](contratos.md):** um contrato pode nascer do processo de compras.
- **[Empenho](empenho.md):** a autorização gerada aqui segue para o empenho.
- **[Material](material.md):** a ordem de compra é recebida no almoxarifado.
- **[Protocolo](protocolo.md):** o fornecedor usa o cadastro geral (CGM).

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
