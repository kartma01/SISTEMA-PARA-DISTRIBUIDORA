//AÇÕES DO CARRINHO 
//EXPORTANDO AÇÕES
export {adicionarItemEstoque, adicionarProdutoCarrinho, valorFinal, extratoCarrinho, deleteItem}

// ✅ -> adicionar item no estoque
async function adicionarItemEstoque(estoque,item) {
  //IDENTIFICANDO ID IGUAL PARA NÃO COLOCA 2 BEBIDA NO ESTOQUE
  const itemExistente = estoque.find(
    produto => produto.id === item.id
  );    
  
  //IDENTIFICANDO NOME IGUAL POREM COM ID DIFERENTE
  const nomeExistente = estoque.find(
  produto => produto.nome === item.nome
);

if (nomeExistente){
  if (itemExistente) {
    itemExistente.quantidade += item.quantidade;
  } else{
    console.log(`PRODUTO COM OUTRO ID JÁ CADASTRADO`)
  }
} else{
  estoque.push(item);
}
}

//ADICIONAR PRODUTO NO CARRINHO
async function adicionarProdutoCarrinho(nome,estoque,carrinho,quantidade) {
    const produtoExiste = estoque.find(
        item => item.nome === nome
    );
     //PEGA O ID DO PRODUTO (LOCAZAÇÃO)
    const index = estoque.findIndex(item => item.nome === nome);

    if (produtoExiste) {
        //VERIFICA SER TEM A QUANTIDADE DE PRODUTO NO ESTOQUE
        if (quantidade <= estoque[index].quantidade  ){
          estoque[index].quantidade -= quantidade
          carrinho.push({nome, quantidade, preco:produtoExiste.preco , subtotal: produtoExiste.preco * quantidade});

          //VERIFICAR SER O PRODUTO FICOU COM QUANTIDADE 0 NO ESTOQUE
          if (estoque[index].quantidade === 0){
            console.log(`${nome} Ficou com 0 produtos no Estoque`)
          }
         
          console.log("PRODUTO ADICIONADO NO CARRINHO");
        }else{
          console.log(`Quantidade de ${nome} Além do Estoque (${estoque[index].quantidade})`)
          }
    } else {
        console.log("PRODUTO NÃO EXISTE");
    }
}

// -> deletar item do carrinho
async function deleteItem(carrinho, nome, quantidade,estoque) {

  const index = carrinho.findIndex(
    produto => produto.nome === nome
  );

  const produtoID = estoque.findIndex(
    produto => produto.nome === nome
  );

  if ( index !== -1 && quantidade <= carrinho[index].quantidade) {
    carrinho[index].quantidade -= quantidade;
    carrinho[index].subtotal = carrinho[index].quantidade * carrinho[index].preco;
    
    //ADICIONAR NO ESTOQUE
    if (produtoID !== -1) {
    estoque[produtoID].quantidade += quantidade;
    console.log(`${quantidade} ${nome} FOI RETIRADO DO CARRINHO \n`)
  }

    if (carrinho[index].quantidade === 0) {
      carrinho.splice(index, 1);
      console.log(`${nome} FOI RETIRADO DO CARRINHO \n`)
    }

  } else {

    console.log("ITEM NÃO ENCONTRADO OU QUANTIDADE INVÁLIDA");

  }
}

  //RETORNANDO VALOR DENTRO DO CARRINHO
  function valorFinal(carrinho) {
    let valorTotal = 0 
    for (let i = 0; i < carrinho.length; i++){
      valorTotal += carrinho[i].subtotal
    }
    return valorTotal
  }


//MOSTRA EXTRATO DO CARRINHO
async function extratoCarrinho(carrinho,total) {
  console.log("-------------------EXTRATO DO CARRINHO--------------------- ")
  for (let i = 0; i < carrinho.length; i++){
    console.log(`${carrinho[i].quantidade} - ${carrinho[i].nome} - COM O VALOR DE R$${carrinho[i].preco.toFixed(2)} CADA TOTALIZANDO: R$${carrinho[i].subtotal.toFixed(2)} `)
  }
  console.log(`TOTALIZANDO: R$${total.toFixed(2)} \n`)
}
