📦 Sistema Distribuidora (Node.js)

Um sistema simples de gerenciamento de estoque e carrinho de compras desenvolvido em Node.js puro, com foco em lógica de programação, manipulação de arrays e organização de dados.

🚀 Sobre o projeto

Este projeto simula o funcionamento básico de uma distribuidora, onde é possível:

Cadastrar produtos no estoque
Controlar quantidade disponível
Adicionar produtos ao carrinho
Remover produtos do carrinho
Atualizar automaticamente o estoque
Gerar extrato final da compra

O objetivo principal é praticar lógica de programação e estruturação de sistemas backend com JavaScript.

🧠 Tecnologias utilizadas
Node.js
JavaScript (ES Modules)
Estrutura modular (services)
📁 Estrutura do projeto
src/
 ├── index.js
 └── services/
      ├── bebidas.js
      └── itens.js
      
⚙️ Funcionalidades

📦 Estoque
Adiciona produtos
Evita duplicação por ID ou nome
Atualiza quantidade automaticamente

🛒 Carrinho
Adiciona produtos com quantidade
Valida estoque antes da compra
Atualiza estoque ao adicionar/remover
Remove itens parcialmente ou totalmente

🧾 Extrato
Mostra produtos no carrinho
Calcula subtotal por item
Calcula total final da compra

▶️ Como executar o projeto
1. Clone o repositório
git clone https://github.com/kartma01/sistema-distribuidora.git
2. Acesse a pasta
cd sistema-distribuidora
3. Instale dependências (se necessário)
npm install
4. Execute o projeto
npm run iniciar
📌 Script disponível

No package.json:

"iniciar": "node src/index.js"
🧪 Exemplo de uso

O sistema cria automaticamente produtos e executa operações como:

Adição de itens ao estoque
Inserção no carrinho
Remoção de produtos
Exibição do extrato final
🎯 Objetivo do projeto

Este projeto foi criado com foco em:

Praticar lógica de programação
Entender manipulação de arrays e objetos
Simular um sistema real de backend
Evoluir para projetos mais complexos no futuro

👨‍💻 Autor
Projeto desenvolvido por Kartma01 como parte do aprendizado em Node.js.
