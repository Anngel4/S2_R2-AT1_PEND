let inputTarefa = document.getElementById("inputTarefa")
let btnAdicionar = document.getElementById("btnAdicionar");
let mensagem = document.querySelector("#mensagem");
let itemArmazenado;

let card = document.querySelector("#listaTarefas");

btnAdicionar.addEventListener("click", () => {
        itemArmazenado = inputTarefa.value;

        if (!itemArmazenado) {
                mensagem.className = "alert alert-danger";
                mensagem.innerText = "Campos necessários não preenchidos!";
                inputTarefa.focus();
                return;
        }

        // 1. Criar os elementos
        let novoItem = document.createElement("li");
        novoItem.className = "list-group-item d-flex justify-content-between align-items-center";

        let novoLabel = document.createElement("label");
        novoLabel.className = "form-check-label flex-grow-1";

        let novoCheckbox = document.createElement("input");
        novoCheckbox.type = "checkbox";
        novoCheckbox.className = "form-check-input me-2";

        // 2. Montar a estrutura (Corrigido: Adicionar texto sem apagar o checkbox)
        novoLabel.appendChild(novoCheckbox);
        novoLabel.appendChild(document.createTextNode(itemArmazenado)); // Adiciona o texto ao lado do check

        novoItem.appendChild(novoLabel);

        // 3. Botão REMOVER
        let novoBtn = document.createElement("button");
        novoBtn.className = "btn btn-danger btn-sm";
        novoBtn.textContent = "Remover";
        novoItem.appendChild(novoBtn);

        // 4. Adicionar na lista e limpar
        card.appendChild(novoItem);
        mensagem.className = "alert alert-success";
        mensagem.innerText = "Adicionado com sucesso!";
        inputTarefa.value = "";

        // Eventos dos novos elementos
        novoBtn.addEventListener("click", () => {
                novoItem.remove();
        });

        novoCheckbox.addEventListener("change", () => {
                // Exemplo: Riscar o texto quando marcar o checkbox
                if (novoCheckbox.checked) {
                        novoLabel.classList.add("text-success");
                } else {
                        novoLabel.classList.remove("text-success");
                }
        });
});