function calcular(preco, quantidade){
    if( preco< 0 || quantidade <0){
        throw new Error("Preço e quantidade devem ser valores positivos");
    }
    return preco * quantidade;
}


module.exports = {calcular}