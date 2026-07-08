const botao = document.getElementById("btnClique");
const resultado = document.getElementById("resultado");

let contador = 0;

botao.addEventListener("click", () => {
    contador++;

    resultado.textContent = `Botão clicado ${contador} ${contador === 1 ? "vez" : "vezes"}!`;

    console.log(`Clique número ${contador}`);
});
