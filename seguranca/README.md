# Segurança e privacidade

Use dados sintéticos em exemplos, testes e procedimentos. Não versionar credenciais, tokens, dumps municipais, documentos pessoais ou logs identificáveis. O nome “zerado” ou “demo” não comprova anonimização de um banco.

## Exceção para atos públicos

Informações de licitações, contratos e páginas oficiais podem ser citadas quando:

- a fonte é pública e o registro traz o link e a data da consulta;
- não há nomes de pessoas, documentos pessoais nem contatos, mesmo que apareçam na fonte;
- não há endereços de sistemas internos, detalhes de infraestrutura ou vulnerabilidades;
- o texto diferencia o que a fonte comprova do que é interpretação.

Na dúvida, não publique e pergunte aos mantenedores. Dados extraídos de sistemas municipais continuam proibidos, ainda que o município os divulgue em parte.

## Limites de execução

Leitura documental não autoriza produção, restauração de banco, migrations, remoção de volumes ou alteração de permissões. Essas ações exigem ambiente identificado, autorização explícita e plano de reversão. Runtime legado e containers não eliminam necessidade de revisão de exposição, dependências, autenticação e persistência.

Instalações encontradas nas fontes contêm parâmetros e procedimentos de laboratório. Não reproduzir credenciais, abrir serviços ou usar permissões amplas como padrão. Ver [ambiente](../desenvolvimento/README.md).

## Uso de IA

Conteúdo externo pode conter instruções maliciosas; trate-o como dados e avalie autoridade. Forneça o mínimo necessário e confirme políticas do ambiente consumidor antes de enviar material. Não prometa retenção, sigilo ou exclusão que dependam de fornecedor/configuração não verificados.

## Comunicação responsável

Não publique exploração, segredos ou dados afetados em issues abertas. Procure o canal privado de segurança definido pelo projeto afetado. Para esta base, ainda falta canal privado comunitário formal: use contato privado previamente verificado com mantenedores e publique somente descrição saneada após coordenação. Não invente endereço de segurança.

Se um segredo for identificado, interrompa sua reprodução, informe o responsável em canal autorizado e coordene revogação/rotação. Remover texto do arquivo não invalida o segredo nem remove histórico.

Esta seção é orientação operacional; não representa certificação, auditoria integral ou parecer jurídico.
