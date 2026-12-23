# Exigências recorrentes em editais

Pontos observados na amostra de [editais de referência](editais-de-referencia.md) que costumam decidir se vale participar. Verificado por leitura parcial em 23/12/2026; confirme sempre no edital vigente.

## Prova de conceito

A empresa mais bem classificada demonstra o sistema antes da contratação. O critério varia muito:

| Edital | Mínimo exigido |
| --- | --- |
| Santa Mercedes (SP) | Todos os itens previstos para a prova |
| Itiúba (BA) | 95% dos requisitos funcionais de cada aplicativo; item considerado de grande importância pode desclassificar |
| Poço Redondo (SE) | 90% dos requisitos nativos da solução |
| Laguna (SC) | 85% por módulo; o restante deve ser implementado sem custo adicional |
| Goioerê (PR) | 70% dos requisitos avaliáveis e 100% dos obrigatórios |
| Piraí (RJ) | 70% das especificações de cada sistema não comprovado por atestado |

Repare se o percentual vale por módulo ou no total. Poço Redondo proíbe desenvolver ou corrigir código durante a demonstração.

## Titularidade e software livre

O edital de Baependi pede "comprovação de titularidade da propriedade intelectual do software". A justificativa do mesmo documento admite também o "legítimo direito de exploração".

Exigências assim merecem atenção de quem trabalha com software livre: em geral, quem presta serviço sobre um software sob GPL tem licença para usar, modificar e distribuir, mas não é titular de todo o código.

**Proposta:** pedir esclarecimento, dentro do prazo do edital, sobre a aceitação da licença livre como prova do direito de exploração. O resultado depende do órgão; busque apoio jurídico.

## Subcontratação

- Porto Feliz permite subcontratar módulos específicos, como saúde, assistência social e obras, e a hospedagem.
- Baependi limita a serviços de apoio, como data center e profissionais.
- Santa Mercedes não permite e exige que os sistemas venham da mesma desenvolvedora.

Isso afeta propostas que combinam o e-Cidade com outros sistemas livres.

## Requisitos técnicos

| Requisito | Exemplos na amostra |
| --- | --- |
| Padrão SIAFIC (Decreto nº 10.540/2020) | Piraí, Baependi, Porto Feliz, Itiúba, Santa Mercedes e Áurea |
| Sistema 100% web | Baependi, que não aceita atestado só de cliente-servidor |
| Disponibilidade mensal | 99,5% em Porto Feliz, Baependi e SAAE de Linhares; 99% em Poço Redondo e Goioerê |
| Certificações da hospedagem | Porto Feliz: data center Tier 3 e ISO/IEC 20000-1, 27001, 27017 e 27701 (a última substituível por declaração de conformidade com a LGPD) |
| Banco de dados livre | Santa Mercedes cita Firebird e PostgreSQL |
| Migração de dados | Presente em todos; Baependi dá até 180 dias |
| Prestação de contas estadual | SICOM (MG), SIGFIS (RJ) e AUDESP (SP) |

Em Porto Feliz, as certificações são exigidas do ambiente de hospedagem, que pode ser subcontratado.

## Habilitação

- **Atestado de capacidade técnica:** exigido com frequência. Veja se precisa citar módulos, migração ou integração com o Tribunal de Contas, como o SIGFIS em Piraí.
- **Patrimônio líquido:** 10% do valor estimado em Piraí e 10% do valor da proposta no SAAE de Linhares. Em Poço Redondo, Itiúba e Goioerê, o patrimônio é a alternativa para quem não atinge os índices contábeis.
- **Garantia:** Baependi exige garantia contratual de 2% do valor inicial.

## Antes de decidir

- [ ] Li o termo de referência inteiro, e não só o objeto
- [ ] Comparei os módulos com a **distribuição e a versão** que serão ofertadas
- [ ] Simulei a prova de conceito com dados sintéticos
- [ ] Conferi titularidade, subcontratação e certificações
- [ ] Verifiquei prazos de esclarecimento e impugnação
- [ ] Conferi retificações na página oficial

O [catálogo de módulos](https://github.com/e-cidade/modulos-ecidade) ajuda na comparação, mas não comprova que um módulo esteja homologado em cada distribuição.
