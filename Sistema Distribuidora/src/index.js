import  * as bebidas from "./services/bebidas.js";
import criacaoProduto from "./services/itens.js";


const estoque = []
const carrinho = []

//ADIÇÃO DO PRODUTO NO ESTOQUE
const item1 = await criacaoProduto(1,"Jack Daniels", 159.99,10)
const item2 = await criacaoProduto(2,"Red Bull", 12 ,2)
const item3 = await criacaoProduto(3,"Red Bull", 12 ,1)


//ADIÇÃO DE PRODUTO NO ESTOQUE
await bebidas.adicionarItemEstoque(estoque, item1);
await bebidas.adicionarItemEstoque(estoque, item2);
await bebidas.adicionarItemEstoque(estoque, item3);

//COMO ESTAVA O ESTOQUE
console.log('estoque antes')
console.log(estoque)

//ADIÇÃO DE PRODUTO NO CARRINHO
await bebidas.adicionarProdutoCarrinho("Jack Daniels",estoque, carrinho,3)
await bebidas.adicionarProdutoCarrinho("Red Bull",estoque, carrinho,1)

//REMOVER ITEM DO CARRINHO
await bebidas.deleteItem(carrinho,"Jack Daniels",1,estoque)

//SAIDA DO NOSSO EXTRATO
await bebidas.extratoCarrinho(carrinho,bebidas.valorFinal(carrinho))

//COMO FICOU ESTOQUE DEPOIS
console.log('estoque depois')
console.log(estoque)
