# Licitações de sistemas de gestão pública

Guia para localizar licitações que o e-Cidade pode atender e para avaliar um edital antes de investir na proposta.

| Quero… | Consulte |
| --- | --- |
| Montar uma busca | As seções abaixo |
| Ver exemplos reais de objeto, módulos e valores | [Editais de referência](editais-de-referencia.md) |
| Saber o que costuma ser exigido | [Exigências recorrentes](exigencias-recorrentes.md) |

## 1. Termos principais

Os editais descrevem o mesmo objeto de formas diferentes. Os termos marcados com ✓ aparecem no objeto de pelo menos um dos [editais de referência](editais-de-referencia.md); os demais são sugestões.

| Termo | Observado |
| --- | --- |
| "software de gestão pública" | ✓ |
| "solução integrada de gestão pública" | ✓ |
| "sistema integrado de gestão municipal" | ✓ |
| "software integrado de gestão pública" | ✓ |
| "licença de uso de software" / "licenciamento de uso de software" | ✓ |
| "cessão de direito de uso" | ✓ |
| "locação de software" / "locação de sistemas" | ✓ |
| "SIAFIC" (Decreto nº 10.540/2020) | ✓ |
| "sistema integrado de gestão pública" / "gestão pública municipal" | |
| "ERP" + municipal | |

## 2. Termos de software livre

Trazem menos resultados, com maior aderência: "e-cidade", "ecidade", "software público brasileiro", "software livre" + "gestão municipal", "código aberto" + "gestão pública", "suporte e manutenção" + "e-cidade".

Nenhum dos editais de referência menciona o e-Cidade no objeto. Não dependa só deste grupo.

## 3. Termos por área

Combine sempre com **software**, **sistema** ou **informatização**. Sozinhos, "merenda escolar" ou "folha de pagamento" trazem compra de alimentos e serviços bancários.

| Área | Termos |
| --- | --- |
| Financeiro | "contabilidade pública", "execução orçamentária", "PPA LDO LOA", "tesouraria", "SICONFI", "EFD-Reinf" |
| Compras | "compras e licitações", "gestão de contratos", "almoxarifado" |
| Pessoal | "folha de pagamento", "gestão de pessoal", "eSocial", "ponto eletrônico", "portal do servidor" |
| Tributário | "gestão tributária", "IPTU", "ISSQN", "NFS-e", "ITBI", "dívida ativa" |
| Patrimônio | "controle patrimonial", "gestão de frotas", "controle de abastecimento" |
| Cidadão | "protocolo eletrônico", "processo digital", "ouvidoria", "portal da transparência" |
| Educação | "gestão educacional", "gestão escolar", "alimentação escolar", "transporte escolar", "biblioteca" |
| Saúde | "gestão da saúde", "farmácia", "agendamento de consultas", "TFD" |
| Assistência social | "assistência social", "prontuário SUAS" |
| Outros | "cemitério", "habitação", "obras", "meio ambiente" |

### Prestação de contas por estado

O nome do sistema do Tribunal de Contas ajuda a filtrar por estado e indica uma integração que será cobrada.

| Estado | Termo | Fonte |
| --- | --- | --- |
| MG | "SICOM" | Edital de Baependi |
| RJ | "SIGFIS" | Edital de Piraí |
| SP | "AUDESP" | Editais de Porto Feliz e Santa Mercedes |

Contribua com os termos dos demais estados.

## 4. Quem contrata

Prefeitura, câmara municipal, autarquia, serviço autônomo de água e esgoto (SAAE), fundação municipal, instituto de previdência e consórcio intermunicipal.

## 5. Termos a excluir

"pavimentação", "gêneros alimentícios", "aquisição de veículos", "computadores", "antivírus", "Microsoft", "instituição financeira", "correio eletrônico".

## 6. Exemplo de busca

A sintaxe varia por portal. Onde não houver operadores, pesquise um termo por vez.

```text
("software" OR "sistema integrado" OR "licença de uso")
AND ("gestão pública" OR "gestão municipal" OR "contabilidade pública")
NOT ("antivírus" OR "Microsoft")
```

## 7. Onde pesquisar

| Portal | Uso |
| --- | --- |
| [PNCP](https://pncp.gov.br/app/editais) | Ponto de partida: reúne contratações feitas pela Lei nº 14.133/2021 |
| [Querido Diário](https://queridodiario.ok.org.br/) | Busca textual em diários oficiais municipais |
| [Compras.gov.br](https://www.gov.br/compras/pt-br/) | Disputa eletrônica |
| [Portal de Compras Públicas](https://www.portaldecompraspublicas.com.br/) | Disputa eletrônica |
| [Licitanet](https://www.licitanet.com.br/) | Disputa eletrônica |
| [BLL](https://bll.org.br/) | Disputa eletrônica |
| [BNC](https://bnc.org.br/) | Disputa eletrônica |
| [Licitar Digital](https://www.licitardigital.com.br/) | Disputa eletrônica |
| [Compras BR](https://www.comprasbr.com.br/) | Disputa eletrônica |
| [Licitações-e](https://www.licitacoes-e.com.br/) | Disputa eletrônica |
| [Compras RS](https://www.compras.rs.gov.br/editais/pesquisar) | Portal estadual |

Consulte também o site e o diário oficial do município. Alguns usam plataforma própria.

Para saber qual sistema o município já utiliza, veja o [observatório](https://e-cidade.github.io/modulos-ecidade/). Ausência de registro não significa ausência de sistema.

## 8. Triagem rápida

1. O objeto é gestão pública ou só uma área, como educação? Há módulos sem equivalente na distribuição usada?
2. A sessão ainda está aberta? Há retificação, suspensão ou republicação?
3. Alguma [exigência](exigencias-recorrentes.md) impede a participação, como titularidade do software?
4. Qual é o percentual mínimo da prova de conceito, e quando ela ocorre?
5. Os prazos de migração e implantação são viáveis?

## Como contribuir

Acrescente termos, portais ou editais por Pull Request, conforme o [guia de contribuição](../governanca/contribuicao.md).

- Use apenas informação de ato público e cite número, órgão e data.
- Publique editais só depois da sessão. Confira o prazo atual no PNCP, pois a data pode ter mudado.
- Inclua o link do PNCP ou da página oficial.
- Não inclua propostas, preços ofertados, estratégia, certidões, atestados, contatos nem nomes de pessoas.
- Não anexe os PDFs; indique onde o documento foi publicado.

Este guia não é parecer jurídico. Prevalece sempre o texto vigente do edital.
