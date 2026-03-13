let inputTarefa = document.getElementById("inputTarefa")
let btnAdicionar = document.getElementById("btnAdicionar");
let mensagem = document.querySelector("#mensagem");
let itemArmazenado;
let novoItem;

let card = document.querySelector("#listaTarefas");


btnAdicionar.addEventListener("click", () => {
        itemArmazenado = inputTarefa.value

        if (!itemArmazenado) {
                //Bootstrap vermelho em alerta
                mensagem.className = "alert alert-danger"; 
                mensagem.innerText = "Campos necessários não preenchidos!";

                //focus: assim que o erro é identificado, aparece o aviso e aí um 'foco' no input
                inputTarefa.focus();
        }

        if (itemArmazenado) {
                //bootstrap verde em sucesso
                mensagem.className = "alert alert-success"
                mensagem.innerText = "Adicionado com sucesso!";
                novoItem = document.createElement("li");
                novoItem.innerText = itemArmazenado;
                card.appendChild(novoItem)
                inputTarefa.value = ""
        }

});