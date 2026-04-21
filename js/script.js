const board = document.getElementById("board")
const celulas = document.querySelectorAll(".cell")
const status = document.getElementById("status")
const mensagem = document.getElementById("mensagem")
const placarX = document.getElementById("placarX")
const placarO = document.getElementById("placarO")
const botao = document.getElementById("btnReiniciar")

let jogadorAtual = "X" 
let jogoAtivo = true 
let tabuleiro = ["", "", "", "", "", "", "", "", ""] 

function clicarCelula(event) {
    if (!jogoAtivo) return 

    const index = event.target.dataset.index 

    if (tabuleiro[index] !== "") return 

    tabuleiro[index] = jogadorAtual
    event.target.innerText = jogadorAtual 

    verificarVencedor()

    verificarEmpate()

    jogadorAtual = jogadorAtual === "X" ? "O" : "X"
    status.innerText = `Vez do jogador ${jogadorAtual}` 
}

function verificarVencedor() {

    let combinacoes = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
]
    combinacoes.forEach((combinacao) => {
        const [a, b, c] = combinacao 
        if (tabuleiro[a] === jogadorAtual && tabuleiro[b] === jogadorAtual && tabuleiro[c] === jogadorAtual) { 
            jogoAtivo = false
            mensagem.innerText = `Jogador ${jogadorAtual} venceu!` 
            if (jogadorAtual === "X") {
                placarX.innerText = Number(placarX.innerText) + 1
            } else {
                placarO.innerText = Number(placarO.innerText) + 1 
            }
        }
        
    })
}

celulas.forEach((celula) => {
    celula.addEventListener("click", clicarCelula) 
})

function verificarEmpate() {
    
    if (tabuleiro.every((posicao) => posicao !== "") && jogoAtivo) {
        jogoAtivo = false
        mensagem.innerText = "Empate!"
    } 
}

botao.addEventListener("click", () => {
    tabuleiro = ["", "", "", "", "", "", "", "", ""]
    jogoAtivo = true
    jogadorAtual = "X"
    status.innerText = "Vez do jogador X"
    mensagem.innerText = ""
    celulas.forEach((celula) => { 
    celula.innerText = ""
    })
})