let btnApertar = document.getElementById("btnApertar");
let mensagem = document.querySelector("#mensagem");


btnApertar.addEventListener("click", () => {
        mensagem.innerText = `Texto alterado com JavaScript!`
        mensagem.className = `text-success fw-bold`

});