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

let n1 = [8,4,7,6,20];
let pares = n1.filter(n=> n % 2 === 0)
    console.lof(pares)
    ;
let numbers = [10,20,80,6,9,7]
let maior = numbers.filter(n=> n > 20)
console.log(maior)

let cores = ["rosa","vermelho"] /*para identificar se realmente existe a cor rosa dentro do array cores, utilizamos o método includes()*/
console.log(cores.includes("rosa"))

let = valores = [2,58,8,6]
let temImpar = valores.some(n=> n % 2 !== 0) /*para identificar se existe algum número impar dentro do array n1, utilizamos o método some()*/
console.log(temImpar)

//every()- para identificar se todos os números do array são pares, utilizamos o método every()
let todosPares = valores.every(n=> n % 2 !== 0)
console.log(todosPares)

let alunos =[
    {nome: "João", nota: 9},
    {nome: "Maria", nota: 3},
    {nome: "Pedro", nota: 8}
];
let reprovados = alunos.some(a => a.nota <= 6) /*para identificar se existe algum aluno aprovado, utilizamos o método some()*/
console.log(reprovados)

let passaram = alunos.every(a => a.nota >= 6) /*para identificar se todos os alunos passaram, utilizamos o método every()*/
console.log(passaram)


const fruits = ['apple', 'banana', 'cherry'];
fruits.sort();