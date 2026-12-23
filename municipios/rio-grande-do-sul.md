# Piloto: fornecedores no Rio Grande do Sul

Teste de coleta automática de contratos de sistemas de gestão pública no PNCP, feito em 23/12/2026.

**Estado: candidatos não revisados.** O contrato mostra qual empresa foi contratada, não qual sistema está em uso.

## Cobertura

| Medida | Valor |
| --- | --- |
| Contratos encontrados | 177 |
| Municípios com algum contrato | 103 de 497 |
| Municípios com contrato vigente na data da consulta | 54 de 497 |

Os demais municípios não apareceram na busca. Eles podem ter descrito o objeto com outras palavras, contratado antes do PNCP ou não ter publicado.

## Municípios com contrato vigente, por fornecedor

| Fornecedor | Municípios |
| --- | --- |
| GovernançaBrasil | 12 |
| Abase | 7 |
| IPM Sistemas | 6 |
| Thema | 5 |
| Betha | 3 |
| Città | 3 |
| System | 3 |
| DBSeller | 2 |
| Delta Soluções | 2 |
| Digifred | 2 |
| Tecnosweb | 1 |
| Outros | 14 |

As variações do nome de cada empresa foram agrupadas. Um município pode aparecer em mais de uma linha, pois prefeitura, câmara e autarquias contratam separadamente. **Não é participação de mercado:** a busca é parcial e inclui contratos de áreas específicas.

## Limites encontrados

- Há falsos positivos, sobretudo em "Outros": clínicas, relógios de ponto e sistemas de trânsito.
- A busca do PNCP ignora o hífen; pesquisar só "e-cidade" devolve tudo que contém "cidade".
- O PNCP derruba conexões em sequência rápida. A coleta pausa entre consultas e leva vários minutos. Se parte das consultas falhar, os registros anteriores são mantidos; veja o campo `consultas` do arquivo e repita mais tarde.

## Repetir a coleta

Com Node.js 20 ou superior, na raiz do repositório:

```sh
node ferramentas/coletar-contratos.mjs --uf RS
node ferramentas/coletar-contratos.mjs --ecidade
```

O resultado vai para [candidatos-rs.json](dados/candidatos-rs.json) e [candidatos-ecidade.json](dados/candidatos-ecidade.json). Nada entra no mapa automaticamente: revise a fonte e só então edite [ecidade.json](dados/ecidade.json).

O arquivo não guarda o texto do objeto, que pode citar servidores, e omite nomes de empresários individuais.
