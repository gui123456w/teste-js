const names = ["Aranha", "Batman", "Robin", "Superman", "Flash"];

names.forEach((name) => {
    console.log(name);
});
    names.push("Pinguim")
        console.log(names)
    ;
    names.pop()
        console.log(names)
    ;
    names.shift()
        console.log(names)
    ;
    names.unshift("Coringa")
        console.log(names)
    ;
    names.splice(1, 1)
        console.log(names)
    ;
    names.splice(1, 0)
        console.log(names)
    ;
    names.splice(2, 0, "Mulher Maravilha")
        console.log(names)
    ;