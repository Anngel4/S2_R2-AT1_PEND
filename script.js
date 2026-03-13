let nomeCliente = document.getElementById("nomeCliente")
let btnCadastrar = document.getElementById("btnCadastrar");
let mensagem = document.querySelector("#mensagem");
let nomeArmazenado


btnCadastrar.addEventListener("click", () => {
    nomeArmazenado = nomeCliente.value
    

    if (nomeArmazenado) {
        mensagem.innerText = `Seja bem vinda(o), ${nomeArmazenado}!!`
        mensagem.className = `text-success fw-bold`
    } 
});