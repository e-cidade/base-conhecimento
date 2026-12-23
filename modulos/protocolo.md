# Protocolo e processos

Registra processos administrativos e acompanha sua passagem entre departamentos. Também mantém o CGM, cadastro geral de pessoas e empresas usado por todo o sistema.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 23/12/2026. As telas não foram executadas. Regras com o link "mensagem do sistema" foram deduzidas do aviso exibido, sem conferir toda a validação. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Abrir processo | [`pro4_protprocesso001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/pro4_protprocesso001.php) |
| Definir tipos de processo e andamento padrão | [`pro1_tipoproc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/pro1_tipoproc001.php), [`pro1_andpadrao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/pro1_andpadrao001.php) |
| Transferir para outro departamento | [`pro4_proctransfer001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/pro4_proctransfer001.php) |
| Receber processo transferido | [`pro4_concluitrans001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/pro4_concluitrans001.php) |
| Incluir despacho interno | [`pro4_procandamint001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/pro4_procandamint001.php) |
| Anexar documentos | [`prot4_processodocumento001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/prot4_processodocumento001.php) |
| Apensar processos | [`prot4_apensarprocesso001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/prot4_apensarprocesso001.php) |
| Arquivar | [`pro4_procarquiv001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/pro4_procarquiv001.php) |
| Consultar processo | [`pro3_consultaprocesso001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/pro3_consultaprocesso001.php) |
| Consultar CGM | [`prot3_consultacgmnovo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/prot3_consultacgmnovo001.php) |

A pasta também guarda telas de obras, alvará e habite-se, que não são tratadas aqui.

## Como o processo anda

1. **Abertura:** o processo recebe tipo, titular e departamento inicial.
2. **Transferência:** registra o departamento de destino e, se informado, o usuário. O processo ainda não mudou de lugar ([`transferir`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/processoProtocolo.model.php#L323)).
3. **Recebimento:** o destino recebe e o sistema cria um andamento, que passa a ser o atual ([`receber`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/processoProtocolo.model.php#L390)).
4. **Arquivamento:** registra o histórico e cria um último andamento no próprio departamento ([`arquivar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/processoProtocolo.model.php#L485)).

## Regras que o código aplica

- Na tela de recebimento, só aparecem transferências para o departamento atual, sem usuário definido ou destinadas ao usuário conectado ([`pro4_concluitrans001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/pro4_concluitrans001.php#L124)). O método `receber` não repete essa verificação; quem o chama de outro ponto do código precisa validar o destinatário.
- O andamento padrão define a sequência de departamentos de cada tipo de processo e indica o próximo destino ([`transferirPorAndamentoPadrao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/processoProtocolo.model.php#L656)).
- Só o departamento em que o processo está pode anexar documentos ([`prot4_processodocumento.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/protocolo/prot4_processodocumento.RPC.php#L110)).
- Cada arquivo anexado pode ter até 30 MB ([mensagem do sistema](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/mensagens/patrimonial/protocolo/ProcessoDocumento.json)).
- A numeração é controlada por ano. Um parâmetro global define se ela é única ou separada por instituição ([`ProcessoProtocoloNumeracao.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/protocolo/ProcessoProtocoloNumeracao.model.php)).

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`protprocesso`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_protprocesso_classe.php) | Processo: tipo, titular, requerente e andamento atual |
| [`tipoproc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_tipoproc_classe.php) | Tipos de processo |
| [`andpadrao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_andpadrao_classe.php) | Departamentos, ordem e prazo em dias por tipo |
| [`proctransfer`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_proctransfer_classe.php) | Transferências: origem, destino e usuário |
| [`proctransferproc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_proctransferproc_classe.php) | Processos de cada transferência |
| [`procandam`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_procandam_classe.php) | Andamentos e despachos |
| [`proctransand`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_proctransand_classe.php) | Ligação entre transferência e andamento |
| [`procandamint`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_procandamint_classe.php) | Despachos internos |
| [`protprocessodocumento`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_protprocessodocumento_classe.php) | Documentos anexados |
| [`processosapensados`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_processosapensados_classe.php) | Processo principal e apensados |
| [`procarquiv`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_procarquiv_classe.php) | Arquivamentos |
| [`protprocessonumeracao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_protprocessonumeracao_classe.php) | Próximo número por ano e instituição |
| [`cgm`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cgm_classe.php) | Pessoas e empresas |
| [`cgmfisico`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cgmfisico_classe.php) | Dados de pessoa física |
| [`cgmjuridico`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cgmjuridico_classe.php) | Dados de pessoa jurídica |

O CGM guarda dados pessoais. Use registros sintéticos em testes, exemplos e capturas de tela.

## Ligação com outros módulos

- **Todos os que usam CGM:** por exemplo, o fornecedor do bem em [Patrimônio](patrimonio.md) e o da ordem de compra em [Material](material.md).
- **Ouvidoria:** tem um modelo próprio que também transfere e recebe processos ([`processoOuvidoria.model.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/processoOuvidoria.model.php)).

## Manual

[Manual_Protocolo.pdf](https://github.com/e-cidade/manuais/blob/main/arquivos/Manual_Protocolo.pdf), no acervo comunitário. O conteúdo não foi conferido com esta versão do código.

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
