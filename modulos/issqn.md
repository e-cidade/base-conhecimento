# ISSQN e alvará

Cuida do cadastro de empresas e autônomos (inscrição municipal), do cálculo do ISSQN e da taxa de alvará, das notas avulsas e das retenções.

> **Fonte:** leitura do código da [distribuição Contass](https://github.com/e-cidade/e-cidade-Contass/tree/d6c651f2553f9e619ced489d6fc7707ad255bd20), commit `d6c651f`, em 25/12/2026. As telas não foram executadas. Outras distribuições podem ser diferentes.

## O que o módulo faz

| Tarefa | Telas de entrada |
| --- | --- |
| Cadastrar atividades e classes | [`iss1_ativid001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_ativid001.php), [`iss1_classe001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_classe001.php) |
| Definir os parâmetros gerais e os do exercício | [`iss1_parissqn002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_parissqn002.php), [`iss1_cissqn001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_cissqn001.php) |
| Cadastrar cálculos e tipos de cálculo | [`iss1_cadcalc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_cadcalc001.php), [`iss1_tipcalc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_tipcalc001.php) |
| Cadastrar a inscrição municipal | [`iss1_issbase004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issbase004.php) |
| Registrar isenção e paralisação | [`iss4_issisen001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_issisen001.php), [`iss1_issbaseparalisacao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issbaseparalisacao001.php) |
| Calcular uma inscrição ou todas | [`iss4_isscalc001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_isscalc001.php), [`iss4_calcissgeral001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_calcissgeral001.php) |
| Emitir os carnês | [`iss4_emiteissqnaba001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_emiteissqnaba001.php) |
| Lançar ISSQN variável ou competência sem movimento | [`iss1_issvar001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issvar001.php), [`iss4_issvarsemmov001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_issvarsemmov001.php) |
| Emitir nota avulsa | [`iss1_issnotaavulsa001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issnotaavulsa001.php) |
| Liberar, renovar, transformar e baixar alvará | [`iss4_liberacaoalvara_001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_liberacaoalvara_001.php), [`iss4_renovacaoalvara001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_renovacaoalvara001.php), [`iss4_transformacaoalvara001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_transformacaoalvara001.php), [`iss4_baixaalvara_001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_baixaalvara_001.php) |
| Cancelar a última movimentação do alvará | [`iss4_cancelamentoalvara001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_cancelamentoalvara001.php) |
| Controlar optantes do Simples Nacional | [`iss1_isscadsimples001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_isscadsimples001.php), [`iss1_isscadsimplesbaixa001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_isscadsimplesbaixa001.php) |
| Importar e processar arquivos do Simples, do MEI e de retenções | [`iss4_importaarqsimples001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_importaarqsimples001.php), [`iss4_meiimportaarquivo001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_meiimportaarquivo001.php), [`iss4_importaarquivoretencao001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_importaarquivoretencao001.php) |
| Baixar atividades ou a inscrição, e desfazer a baixa | [`iss1_tabativbaixa004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_tabativbaixa004.php), [`iss1_tabativbaixacancela004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_tabativbaixacancela004.php) |
| Consultar inscrições | [`iss3_consinscr001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss3_consinscr001.php) |
| Configurar e consultar a integração com a Redesim | [`iss1_parametros_redesim002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_parametros_redesim002.php), [`iss179_inscricaoredesim.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss179_inscricaoredesim.php) |

## Como funciona o cálculo

1. Cada **atividade** da inscrição tem **tipos de cálculo**, com valores e faixas de quantidade.
2. Cada tipo de cálculo pertence a um **cálculo**, como alvará, ISSQN fixo ou ISSQN variável.
3. A função do banco `fc_issqn` usa esse cadastro para gerar os valores e as parcelas do exercício.

## Regras que o código aplica

As regras do cálculo foram lidas em [`public.fc_issqn.sql`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L1). A versão instalada no banco pode ser outra.

### Cadastro

- O CGM precisa ter CEP e CPF ou CNPJ para receber uma inscrição ([`iss1_issbase014.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issbase014.php#L127)).
- Se o CGM já tiver inscrição, a tela avisa, mas não impede uma nova ([`iss1_issbase014.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issbase014.php#L412)).
- A paralisação exige motivo, data inicial e observação, e não pode coincidir com outro período ([`ParalisacaoEmpresa`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/model/issqn/paralisacao/ParalisacaoEmpresa.model.php#L267)).

### Cálculo

- Empresa paralisada não é calculada, nem sozinha ([`iss4_isscalc.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_isscalc.RPC.php#L163)) nem no cálculo geral ([`iss4_calcissgeral002.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_calcissgeral002.php#L114)).
- Não há cálculo para exercício anterior ao início da empresa ([`fc_issqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L239)), nem para inscrição baixada ([`fc_issqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L448)).
- São obrigatórios o tipo de cálculo da atividade ([`fc_issqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L189)) e o valor base do exercício ([`fc_issqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L415)).
- Se houver pagamento parcial, o cálculo é cancelado ([`fc_issqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L260)).
- MEI não paga a taxa de alvará ([`fc_issqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L907)). A função considera MEI quem está no cadastro do MEI ou no Simples com categoria 3, sem baixa ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L209)).
- A isenção reduz o valor do alvará na receita indicada; com 100% ou imunidade, ele não é gerado ([`fc_issqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L919)).
- O ISSQN variável não é recalculado se a competência já foi para a dívida ativa ([`fc_issqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L1631)) ou tem levantamento fiscal ([`fc_issqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/db/migrations/sqls/functions/public.fc_issqn.sql#L1643)).

### Simples Nacional, alvará e nota avulsa

- A inscrição não pode ter dois registros ativos no Simples. A data inicial não pode ser anterior à da atividade principal nem à última baixa do Simples ([`iss1_isscadsimples001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_isscadsimples001.php#L66)).
- O alvará só pode ser renovado até o limite do seu tipo, sem contar as renovações canceladas ([`iss4_renovacaoalvara.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_renovacaoalvara.RPC.php#L90)).
- Só liberação, baixa e renovação podem ser canceladas ([`iss4_cancelamentoalvara.RPC.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss4_cancelamentoalvara.RPC.php#L98)).
- Um parâmetro define se pessoa jurídica pode emitir nota avulsa e quantas ([`iss1_issnotaavulsa004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issnotaavulsa004.php#L56)).
- A guia da nota avulsa vence no mês seguinte ao do serviço, no dia definido nos parâmetros ([`iss1_issnotaavulsaservico001.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issnotaavulsaservico001.php#L130)).

### Baixa

- Se houver débito vencido, a baixa a pedido é recusada, a menos que o parâmetro permita. A baixa de ofício só avisa ([`iss1_tabativbaixa004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_tabativbaixa004.php#L104)).
- Quando a última atividade é baixada, a inscrição também é ([`iss1_tabativbaixa004.php`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_tabativbaixa004.php#L257)).

## Pontos a testar

Pela leitura do código, estes trechos podem falhar. Nada disso foi testado.

- **Baixa recusada pode baixar o alvará.** A baixa automática do alvará fica fora da verificação de débitos ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_tabativbaixa004.php#L330)). Assim, o alvará pode ser baixado mesmo quando a tela responde "Operação cancelada", ou quando só uma das atividades é baixada.
- **Guia de nota avulsa a partir de R$ 1.000,00 de ISSQN.** A comparação com o valor mínimo troca a vírgula por ponto, mas não tira o ponto de milhar ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issnotaavulsaservico001.php#L114)). Conforme os valores, a guia pode não ser gerada, sem aviso.
- **Cancelamento de nota avulsa.** A tela chama `db_getsesion`, com um "s" a menos ([trecho](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/resources/legacy/issqn/iss1_issnotaavulsacanc001.php#L42)). Essa função não foi encontrada no repositório, então a gravação deve parar com erro.

## Tabelas principais

| Tabela | Conteúdo |
| --- | --- |
| [`issbase`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issbase_classe.php) | Inscrições municipais |
| [`tabativ`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_tabativ_classe.php) | Atividades de cada inscrição |
| [`ativprinc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_ativprinc_classe.php) | Atividade principal |
| [`ativid`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_ativid_classe.php) | Cadastro de atividades |
| [`classe`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_classe_classe.php) | Classes de atividades |
| [`issquant`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issquant_classe.php) | Empregados, área e multiplicador, por exercício |
| [`socios`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_socios_classe.php) | Sócios |
| [`escrito`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_escrito_classe.php) | Escritório contábil da inscrição |
| [`issbaseparalisacao`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issbaseparalisacao_classe.php) | Paralisações |
| [`tabativbaixa`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_tabativbaixa_classe.php) | Baixas de atividades |
| [`issisen`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issisen_classe.php) | Isenções |
| [`parissqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_parissqn_classe.php) | Parâmetros gerais |
| [`cissqn`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cissqn_classe.php) | Parâmetros por exercício |
| [`cadcalc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_cadcalc_classe.php) | Cálculos |
| [`tipcalc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_tipcalc_classe.php) | Tipos de cálculo, com valores e faixas |
| [`ativtipo`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_ativtipo_classe.php) | Tipos de cálculo de cada atividade |
| [`isscalc`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_isscalc_classe.php) | Valores calculados |
| [`issvar`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issvar_classe.php) | ISSQN variável por competência |
| [`issvarsemmov`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issvarsemmov_classe.php) | Lançamentos sem movimento |
| [`issplan`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issplan_classe.php) | Planilhas de retenção |
| [`issplanit`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issplanit_classe.php) | Notas da planilha de retenção |
| [`issnotaavulsa`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issnotaavulsa_classe.php) | Notas avulsas |
| [`issnotaavulsaservico`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issnotaavulsaservico_classe.php) | Serviços da nota avulsa |
| [`isstipoalvara`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_isstipoalvara_classe.php) | Tipos de alvará |
| [`issalvara`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issalvara_classe.php) | Alvarás |
| [`issmovalvara`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_issmovalvara_classe.php) | Movimentações do alvará |
| [`isscadsimples`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_isscadsimples_classe.php) | Optantes do Simples Nacional |
| [`isscadsimplesbaixa`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_isscadsimplesbaixa_classe.php) | Saídas do Simples |
| [`meicgm`](https://github.com/e-cidade/e-cidade-Contass/blob/d6c651f2553f9e619ced489d6fc7707ad255bd20/classes/db_meicgm_classe.php) | CGMs cadastrados como MEI |

## Ligação com outros módulos

- **[Protocolo e CGM](protocolo.md):** a inscrição parte de um CGM e pode indicar um processo.
- **[Cadastro imobiliário e IPTU](iptu.md):** a inscrição pode ser ligada à matrícula do imóvel.
- **[Tesouraria](tesouraria.md):** recebe os pagamentos.
- **[Dívida ativa](divida-ativa.md):** recebe o ISSQN não pago.
- **Fiscalização:** faz o levantamento fiscal. Ainda não tem página.

## Manual

Não há manual específico deste módulo no [acervo comunitário](https://github.com/e-cidade/manuais).

## Falta documentar

- Caminho completo de cada menu: ele fica no banco (`db_itensmenu` e `db_menu`) e depende da instalação.
- Passo a passo das telas, com imagens e dados sintéticos.
- Diferenças nas outras distribuições.
- Integração com sistemas de NFS-e.
