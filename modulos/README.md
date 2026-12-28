# Catálogo de módulos do e-Cidade

O e-Cidade reúne módulos e recursos para apoiar a gestão pública municipal. Este catálogo apresenta **69 módulos e conjuntos funcionais**, organizados em nove áreas, com uma breve descrição de suas finalidades.

Funcionalidades relacionadas são apresentadas em conjunto, como ISSQN/NFS-e, Contratos/Acordos e Agenda/Contatos. A disponibilidade e a abrangência de cada recurso dependem da versão, da configuração e da implantação adotadas. Integrações com órgãos externos dependem das respectivas configurações e homologações.

## Páginas detalhadas

Tarefas, regras, tabelas e telas de cada módulo:

- [Patrimônio](patrimonio.md)
- [Material e almoxarifado](material.md)
- [Protocolo e processos](protocolo.md)
- [Compras](compras.md)
- [Licitações](licitacoes.md)
- [Contratos](contratos.md)
- [Empenho](empenho.md)
- [Contabilidade](contabilidade.md)
- [Orçamento](orcamento.md)
- [Tesouraria](tesouraria.md)
- [Cadastro imobiliário e IPTU](iptu.md)
- [ISSQN e alvará](issqn.md)
- [Arrecadação](arrecadacao.md)
- [Dívida ativa](divida-ativa.md)
- [Cadastro de servidores](servidores.md)
- [Folha de pagamento](folha-de-pagamento.md)

As demais serão escritas aos poucos. Para contribuir com uma, siga a estrutura dessas páginas.

### Como ler o nome das telas

As telas antigas ficam em `resources/legacy/`. O nome costuma indicar o módulo, o tipo e a operação, como em `pat1_bens001.php`:

| Parte | Significado mais comum |
| --- | --- |
| `pat`, `mat`, `pro` ou `prot` | Patrimônio, material e protocolo |
| `com`, `lic`, `aco` ou `ac` | Compras, licitações e contratos |
| `emp`, `con` | Empenho e contabilidade; `con` também aparece em telas de configuração |
| `orc`, `cai` | Orçamento e tesouraria; `cai` também aparece em telas de débitos e carnês |
| `cad`, `iss` | Cadastro imobiliário e IPTU, ISSQN e alvará |
| `arr`, `div` | Arrecadação e dívida ativa |
| `pes`, `rec` | Folha e cadastro de servidores; assentamentos, portarias e estágio probatório |
| `1`, `2`, `3`, `4` | Cadastro, relatório, consulta e procedimento |
| `001`, `002`, `003` em cadastros | Inclusão, alteração e exclusão |
| `001`, `002` em relatórios | Filtros e emissão |
| `.RPC.php` | Chamada feita pela tela, sem interface própria |

É um costume observado nesses módulos, com exceções. Confirme no arquivo.

## Índice

- Financeiro e prestação de contas (9)
- Compras, contratos e suprimentos (5)
- Recursos Humanos e Pessoal (6)
- Saúde (8)
- Educação (6)
- Tributação e arrecadação (9)
- Patrimônio e infraestrutura (6)
- Atendimento e serviços ao cidadão (10)
- Configuração, administração e recursos transversais (10)

## Financeiro e prestação de contas

| Módulo / conjunto funcional | Finalidade |
| --- | --- |
| [Contabilidade](contabilidade.md) | Escrituração, lançamentos, contas e demonstrativos. |
| [Empenho e execução orçamentária](empenho.md) | Empenhos, liquidações e ciclo da despesa. |
| [Tesouraria (Caixa)](tesouraria.md) | Contas, movimentações, pagamentos e conciliação. |
| [Planejamento e Orçamento](orcamento.md) | PPA, LDO, LOA e dotações orçamentárias. |
| Custos | Apuração e critérios de rateio de custos. |
| Controle Interno | Rotinas e relatórios de controle interno. |
| STN / SICONFI e relatórios fiscais | Rotinas de prestação de contas, integração e relatórios fiscais. |
| TCE/MG / SICOM | Arquivos e relatórios de prestação de contas para Minas Gerais. |
| EFD-Reinf | Eventos e rotinas de escrituração de retenções. |

## Compras, contratos e suprimentos

| Módulo / conjunto funcional | Finalidade |
| --- | --- |
| [Compras](compras.md) | Solicitações e processos de aquisição. |
| [Licitações](licitacoes.md) | Processos licitatórios, documentos e integração com PNCP. |
| [Contratos e acordos](contratos.md) | Contratos, aditamentos e acompanhamento de acordos. |
| [Material / Almoxarifado](material.md) | Estoque, movimentações e requisições de materiais. |
| [Cadastro de fornecedores e materiais](compras.md) | Cadastros de apoio às compras. |

## Recursos Humanos e Pessoal

| Módulo / conjunto funcional | Finalidade |
| --- | --- |
| [Pessoal](servidores.md) e [Folha de Pagamento](folha-de-pagamento.md) | Servidores, cálculos de folha e rotinas de pessoal. |
| [Recursos Humanos](servidores.md) | Cargos, lotações e rotinas de gestão de pessoal. |
| eSocial | Formatação, fila e processamento de eventos. |
| Estágio Probatório | Comissões, critérios, agendas e avaliações de estágio. |
| Ponto Eletrônico | Importação de marcações, justificativas, espelho e cálculo de horas. |
| Ipasem | Rotinas específicas de previdência municipal. |

## Saúde

| Módulo / conjunto funcional | Finalidade |
| --- | --- |
| Ambulatorial | Atendimentos e rotinas ambulatoriais. |
| Agendamento de Saúde | Agenda e parâmetros de atendimento. |
| Farmácia | Medicamentos, estoque e dispensação. |
| Laboratório | Exames e rotinas laboratoriais. |
| TFD — Tratamento Fora do Domicílio | Solicitações e rotinas de tratamento fora do município. |
| Vacinas | Cadastros e rotinas de vacinação. |
| Hiperdia | Acompanhamento de pacientes e medicamentos vinculados ao programa. |
| Tele Atendimento | Rotinas de atendimento a distância. |

## Educação

| Módulo / conjunto funcional | Finalidade |
| --- | --- |
| Escola | Matrículas e gestão escolar. |
| Secretaria de Educação | Rotinas de gestão da rede educacional. |
| Docente | Cadastros e atividades de professores. |
| Alimentação Escolar / Merenda | Rotinas de alimentação escolar. |
| Transporte Escolar | Rotinas de transporte de alunos. |
| Biblioteca | Acervo e rotinas de biblioteca. |

## Tributação e arrecadação

| Módulo / conjunto funcional | Finalidade |
| --- | --- |
| [Cadastro Imobiliário / IPTU](iptu.md) | Cadastro e processamento de rotinas do IPTU. |
| [Arrecadação](arrecadacao.md) | Débitos, emissão e rotinas de arrecadação. |
| [Dívida Ativa](divida-ativa.md) | Inscrição, cobrança e certidões de dívida. |
| [ISSQN / NFS-e](issqn.md) | Rotinas de ISS e nota fiscal de serviços. |
| ITBI | Solicitações e rotinas do imposto de transmissão. |
| Contribuição de Melhoria | Cadastros e rotinas de contribuição. |
| Fiscalização Tributária | Fiscalização e processos tributários. |
| Água e Esgoto | Gestão de saneamento, com cadastro, leitura, faturamento e atendimento. |
| Inflatores | Índices e atualização monetária. |

## Patrimônio e infraestrutura

| Módulo / conjunto funcional | Finalidade |
| --- | --- |
| [Patrimônio](patrimonio.md) | Bens, movimentações e inventário. |
| Veículos / Frotas | Veículos, abastecimentos e manutenção. |
| Obras | Cadastros e acompanhamento de obras. |
| Habitação | Programas, inscrições e candidatos. |
| Meio Ambiente | Cadastros e rotinas ambientais. |
| Trânsito | Rotinas de trânsito e processamento de infrações. |

## Atendimento e serviços ao cidadão

| Módulo / conjunto funcional | Finalidade |
| --- | --- |
| Prefeitura On-line | Serviços municipais on-line. |
| Site Institucional | Rotinas de conteúdo e portal institucional. |
| Ouvidoria | Manifestações e acompanhamento de processos. |
| [Protocolo e processos](protocolo.md) | Cadastro, tramitação e consulta de processos. |
| Portal da Transparência | Documentos e integração para publicação de informações. |
| Atendimento e Projetos | Atendimentos e cadastros de projetos relacionados. |
| Agenda e Contatos | Cadastros de contatos e rotinas de agenda. |
| Assistência Social | Cadastros e rotinas de atendimento social. |
| Cemitério | Cadastros e rotinas de gestão de cemitérios. |
| Marcas e Sinais | Cadastros de marcas e sinais. |

## Configuração, administração e recursos transversais

| Módulo / conjunto funcional | Finalidade |
| --- | --- |
| Configuração | Usuários, acessos e parâmetros do sistema. |
| Cadastro Geral | Cadastros compartilhados e pessoas físicas/jurídicas. |
| DBpref | Parâmetros e cadastros específicos das rotinas DBpref. |
| Gestor / BI | Indicadores e rotinas gerenciais. |
| Diversos | Utilitários e rotinas administrativas diversas. |
| Jurídico | Rotinas e processos jurídicos. |
| Notificações | Rotinas de notificações. |
| Workflow | Atividades e fluxos de trabalho. |
| Formulários Dinâmicos | Modelagem, respostas, importação e exportação de formulários. |
| Autenticação, sessões e auditoria | Políticas de acesso, MFA, identidade externa e trilha de auditoria. |

## Proveniência e limites

O catálogo foi transferido do [README do modulos-ecidade](https://github.com/e-cidade/modulos-ecidade/blob/5666094741f857bc2528976493add07688f0b47e/README.md), onde o histórico anterior permanece. Esta página passa a ser a versão mantida.

O catálogo descreve finalidades. Não comprova que um módulo exista ou esteja homologado em cada distribuição; confirme no código da revisão utilizada.

## Veja também

- [Licitações](../licitacoes/README.md): como encontrar editais e comparar os módulos pedidos.
- [Observatório de softwares de gestão municipal](https://e-cidade.github.io/modulos-ecidade/): sistemas utilizados pelos municípios, com fontes.
