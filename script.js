const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
let score = 0;

// Cria o quadrado
const square = document.createElement("div");
square.classList.add("square");
gameArea.appendChild(square);

// Função que posiciona o quadrado aleatoriamente
function moveSquare() {
    const x = Math.random() * (gameArea.clientWidth - 50);
    const y = Math.random() * (gameArea.clientHeight - 50);
    square.style.left = `${x}px`;
    square.style.top = `${y}px`;
}

square.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = String(score);

    // Adiciona a animação
    scoreDisplay.classList.add("score-animate");

    // Remove a classe depois que a animação termina
    setTimeout(() => {
        scoreDisplay.classList.remove("score-animate");
    }, 300); // tempo igual ao da animação no CSS
    moveSquare();
});

// Muda de posição a cada 1 segundo
setInterval(moveSquare, 1000);

// Primeira posição
moveSquare();
