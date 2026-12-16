---
title: "DocKit | Cliente gráfico para MongoDB"
description: "Conecte o DocKit ao MongoDB no macOS, Windows ou Linux. Consulte documentos com find, confira os resultados e exporte uma amostra em CSV ou JSON."
sidebar: false
---

# Cliente gráfico para MongoDB

O [DocKit](/pt-BR/products/dockit/) é um aplicativo de código aberto para macOS, Windows e Linux. A edição Community permite explorar coleções, escrever consultas e exportar resultados. Você também pode abrir conexões com Elasticsearch, OpenSearch e DynamoDB no mesmo aplicativo.

[Baixar o DocKit](/pt-BR/download#dockit)

## Conectar ao MongoDB

1. Clique em **+** e escolha **MongoDB**.
2. Informe o endereço, a porta e o banco de autenticação. Se usar o Atlas, confira as opções de TLS e o acesso de rede do seu computador.
3. Use uma conta com permissão de leitura, teste a conexão e selecione o banco que contém a coleção.

Veja como [configurar a conexão](/pt-BR/docs/dockit/connect-to-server) para o seu ambiente.

## Consultar uma coleção

Se a sua coleção de teste se chama `orders`, esta consulta retorna até 20 pedidos em aberto.

```javascript
db.orders.find({ status: "open" }).limit(20)
```

Execute com **⌘ + Enter** no macOS ou **Ctrl + Enter** no Windows e Linux. Confira os campos na tabela e mude para a visualização JSON para inspecionar objetos aninhados. Antes de exportar, verifique o filtro e o limite de documentos. O [guia de consultas do MongoDB](/pt-BR/docs/dockit/mongodb-workspace) explica como examinar os resultados.

## Quando usar a edição Ultimate

Para gerar consultas com um modelo de IA ou conectar um agente pelo MCP Bridge, [compare os planos](/pt-BR/pricing). O modelo escolhido pode receber informações sobre a estrutura dos dados e os resultados das consultas. Teste com dados fictícios antes de conceder acesso a uma base real.
