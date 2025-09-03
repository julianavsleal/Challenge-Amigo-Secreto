//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = [];

function adicionarAmigo(){
    let input = document.getElementById("amigo");
    let amigo = input.value.trim();

    if (amigo === ""){
        alert("Por favor, insira um nome válido.")
        return;
    }
    amigos.push(amigo);

    atualizarLista();

    input.value = "";
}

function atualizarLista(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++){
        let li = document.createElement("li");
        li.textContent = amigos [i];
        lista.appendChild(li);
    }
}

function sortearAmigo(){

    if(amigos.length === 0){
        alert("A lista de amigos está vazia. Adicione nomes antes de sortear.");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    document.getElementById("resultado").innerHTML = "Amigo Sorteado: " + amigoSorteado;
}