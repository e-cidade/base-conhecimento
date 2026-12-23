# Municípios que usam o e-Cidade

Levantamento de registros públicos de uso do e-Cidade. Está em construção: **se um município não aparece, isso não significa que ele não usa.**

<!-- mapa-ecidade -->

Dados: [ecidade.json](dados/ecidade.json).

## Como ler

- **Com registro de uso:** contrato vigente que cita o e-Cidade ou página oficial que o apresenta. Vale para o órgão indicado, não para toda a administração municipal.
- **A confirmar:** contrato encerrado ou texto que não deixa claro se o sistema continua em uso.

Contratos foram consultados no PNCP em 23/12/2026. As páginas oficiais vêm do levantamento de 21/10/2026 do [observatório](https://e-cidade.github.io/modulos-ecidade/) e não foram conferidas de novo.

## Incluir ou corrigir um município

Edite [ecidade.json](dados/ecidade.json) e abra um Pull Request. Cada registro precisa de ao menos uma fonte pública.

| Campo | Conteúdo |
| --- | --- |
| `ibge` | Código de sete dígitos, entre aspas |
| `latitude`, `longitude` | Centro do município, disponível em `https://servicodados.ibge.gov.br/api/v3/malhas/municipios/CODIGO/metadados` |
| `situacao` | `em_uso` ou `a_confirmar` |
| `orgao` | Quem usa: prefeitura, câmara, autarquia |
| `resumo` | O que a fonte demonstra |
| `vigencia_fim` | Fim do contrato em `AAAA-MM-DD`, ou `null` |
| `consultado_em` | Data da consulta em `AAAA-MM-DD` |
| `fontes` | Lista com `titulo` e `url` |

Não inclua nomes de pessoas, contatos nem endereços de sistemas internos. Quando um contrato terminar, reveja a situação.

## Outros sistemas

O [piloto do Rio Grande do Sul](rio-grande-do-sul.md) testa uma forma de mapear os fornecedores de sistemas de gestão em cada estado.
