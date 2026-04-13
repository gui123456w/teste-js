let names = ["Neymar","Lewandowski"];

console.log(names);

console.log(`Tamanho do array: ${names.length}`);


console.log(`indice ${names[0]}`)


for(let contador = 0; contador <names.length;contador++){
    let mensagem = `boas vindas ${names[contador]}`
    console.log(mensagem);
}





/*
    const cores = ["Amarelo","Azul","Vermelho"];

    cores.forEach((cores)=> {
        console.log(cores);
    });

    cores.push("verde")
    console.log(cores);


    cores.pop()
    console.log(cores);
    remover

    cores.shift()
    console.log(cores);


    cores.unshift("Rosa")
    console.log(cores);

    cores.slipe(1,1)
    console.log(cores);



    cores.splice(1,0,"Preto")
    console.log(cores);
*/