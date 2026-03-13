let nomeItem = document.getElementById("nomeItem");
let btnAdicionarItem = document.getElementById("btnAdicionarItem");
let itemArmazenado

let card = document.querySelector(".Lista");
let novoItem

btnAdicionarItem.addEventListener("click", () => {
        itemArmazenado = nomeItem.value

        if (itemArmazenado) {
         novoItem = document.createElement("li");
         novoItem.innerText = itemArmazenado;
         card.appendChild(novoItem)
        }

});