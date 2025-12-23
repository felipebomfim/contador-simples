const contadorElement = document.getElementById("contador");
const botaoMaisElement = document.getElementById("botao-mais");
const botaoMenosElement = document.getElementById("botao-menos");

let contador = 0;

botaoMaisElement.onclick = function () {
    contador++;
    updateContadorElement();
};

botaoMenosElement.onclick = function () {
    contador--;
    updateContadorElement();
};

const updateContadorElement = () => {
    contadorElement.innerText = contador;
}