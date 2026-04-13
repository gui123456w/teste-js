
const names = ["Aranha", "Batman", "Robin", "Superman", "Flash"]

function atualizarLista() {
    const ul = document.getElementById("lista")
    ul.innerHTML = ""

    names.forEach((name) => {
        const li = document.createElement("li")
        li.innerText = name
        ul.appendChild(li)
    })
}

function addName() {
    const input = document.getElementById("filmeInput")
    if (input.value !== "") {
        names.push(input.value)
        input.value = ""
        atualizarLista()
    }
}

function removeUltimo() {
    names.pop()
    atualizarLista()
}

function removePrimeiro() {
    names.shift()
    atualizarLista()
}

function addInicio() {
    names.unshift("Pinguim")
    atualizarLista()
}

function removeSegundo() {
    names.splice(1, 1)
    atualizarLista()
}

function addP() {
    names.splice(1, 0, "Mulher Maravilha")
    atualizarLista()
}

atualizarLista()
