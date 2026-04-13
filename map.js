const nums = [1,2,3,4,5];

let resultado = nums.map(function(valor){
    return valor * 2;

})
console.log(resultado);

const produtos = [
    {nome: "Banana", preco: 2},
    {nome: "Berinjela", preco: 2},
    {nome: "Laranja", preco: 4}
]
const produtosDescontos = produtos.map(function(produto){
    return {
        nome: produto.nome,
        preco: produto.preco * 0.10
    }
})
console.log(produtosDescontos);

const soma = [
    {nome: "Banana", preco: 2},
    {nome: "Berinjela", preco: 2},
    {nome: "Laranja", preco: 4}
]
const total = soma.reduce(function(acumulador,soma){
    return acumulador + soma.preco;
})
console.log(total);