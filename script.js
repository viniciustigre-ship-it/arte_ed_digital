const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach(function (botaoCurtir) {
    let curtiu = false;
    botaoCurtir.addEventListener("click", curtir);

    function curtir() {
        const contador = botaoCurtir.querySelector("span");
        if (curtiu === false) {
            contador.textContent++;
            curtiu = true;
        } else {
            contador.textContent--;
            curtiu = false;
        }
    }
});

const btnTema = document.querySelector(".btn-tema");
btnTema.addEventListener("click", mudarTema);

function mudarTema() {
    document.body.classList.toggle("tema-escuro");
    
    // Alterna o ícone do botão conforme o tema ativo
    if (document.body.classList.contains("tema-escuro")) {
        btnTema.textContent = "🌙";
    } else {
        btnTema.textContent = "🌞";
    }
}