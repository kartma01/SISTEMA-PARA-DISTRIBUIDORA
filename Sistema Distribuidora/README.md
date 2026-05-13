# Sistema Distribuidora

Projeto em Node.js para simular um sistema de estoque e carrinho.

## Funcionalidades

- Cadastro de produtos no estoque
- Adição ao carrinho
- Controle de quantidade
- Remoção de itens
- Extrato final da compra

## Como rodar

npm run iniciar

## Como o sistema funciona

O sistema possui duas estruturas principais:

### Estoque
Responsável por armazenar os produtos disponíveis.

Cada produto possui:
- id
- nome
- preço
- quantidade

### Carrinho
Responsável por armazenar os produtos comprados pelo usuário.

Quando um produto é adicionado:
- Ele sai do estoque
- Vai para o carrinho
- O valor total é calculado automaticamente