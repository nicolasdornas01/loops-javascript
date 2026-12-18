// Atividade de fixacao - for e while em JavaScript

// ================= FOR =================

// 1 - caixas avariadas
console.log("--- 1 ---");
const lotes = ["OK", "OK", "Avariado", "OK", "Avariado", "OK"];
let avariadas = 0;
for (let i = 0; i < lotes.length; i++) {
    if (lotes[i] === "Avariado") {
        avariadas++;
    }
}
console.log("Caixas avariadas: " + avariadas);

// 2 - soma so dos dias com lucro
console.log("--- 2 ---");
const fluxo = [1500, -300, 2100, -150, 3200];
let lucro = 0;
for (let i = 0; i < fluxo.length; i++) {
    if (fluxo[i] > 0) {
        lucro += fluxo[i];
    }
}
console.log("Total de lucro: R$ " + lucro);

// 3 - tentativas suspeitas no log
console.log("--- 3 ---");
const logs = ["08:00 - Sucesso", "09:30 - Falha", "09:31 - Falha", "09:35 - Sucesso"];
for (let i = 0; i < logs.length; i++) {
    if (logs[i].includes("Falha")) {
        console.log("Atenção: Tentativa suspeita no índice " + i);
    }
}

// 4 - desconto de 10% so em periferico
console.log("--- 4 ---");
const carrinho = [
    { nome: "Monitor", preco: 1200, categoria: "Tela" },
    { nome: "Teclado Mecânico", preco: 300, categoria: "Periférico" },
    { nome: "Mouse Gamer", preco: 150, categoria: "Periférico" },
    { nome: "Mesa", preco: 800, categoria: "Móveis" }
];
let total = 0;
for (let i = 0; i < carrinho.length; i++) {
    let preco = carrinho[i].preco;
    if (carrinho[i].categoria === "Periférico") {
        preco = preco * 0.9;
    }
    total += preco;
}
console.log("Total a pagar: R$ " + total.toFixed(2));

// 5 - 7 dias seguidos trabalhados
console.log("--- 5 ---");
const escala = [true, true, true, true, false, true, true, true, true, true, true, true, false];
let seguidos = 0;
for (let i = 0; i < escala.length; i++) {
    if (escala[i]) {
        seguidos++;
    } else {
        seguidos = 0;
    }
    if (seguidos === 7) {
        console.log("Alerta Trabalhista: Violação encontrada no dia " + (i + 1));
        break;
    }
}

// 6 - quantas vezes aparece "TA" no DNA
console.log("--- 6 ---");
const dna = "ATGCGTTAGCTATAGCTA";
let qtdTA = 0;
for (let i = 0; i < dna.length - 1; i++) {
    if (dna[i] === "T" && dna[i + 1] === "A") {
        qtdTA++;
    }
}
console.log("A sequência TA aparece " + qtdTA + " vezes");

// ================= WHILE =================

// 7 - bateria do drone
console.log("--- 7 ---");
let bateria = 100;
let minutos = 0;
while (bateria > 15) {
    bateria -= 5;
    minutos++;
}
console.log("Alerta: Bateria em 15%. Iniciando protocolo de retorno.");
console.log("O voo durou " + minutos + " minutos");

// 8 - saque com notas de 50
console.log("--- 8 ---");
let valorSaque = 300;
while (valorSaque > 0) {
    console.log("Liberando nota de R$ 50");
    valorSaque -= 50;
}

// 9 - meta de vendas
console.log("--- 9 ---");
const vendas = [200, 450, 800, 120, 2000, 500, 1000];
let somaVendas = 0;
let processadas = 0;
while (somaVendas < 2000 && processadas < vendas.length) {
    somaVendas += vendas[processadas];
    processadas++;
}
console.log("Meta batida com " + processadas + " vendas processadas");

// 10 - investimento ate passar de 15 mil
console.log("--- 10 ---");
let saldo = 10000;
let meses = 0;
while (saldo <= 15000) {
    saldo = saldo * 1.01;
    meses++;
}
console.log("Foram necessários " + meses + " meses (saldo: R$ " + saldo.toFixed(2) + ")");

// 11 - robo
console.log("--- 11 ---");
const passos = [2, 3, "armadilha", 4, 1, 5];
let posicao = 0;
let jogada = 0;
while (posicao < 10 && jogada < passos.length) {
    if (passos[jogada] === "armadilha") {
        posicao -= 2;
    } else {
        posicao += passos[jogada];
    }
    jogada++;
}
if (posicao >= 10) {
    console.log("Vitória! O robô chegou na posição " + posicao + " em " + jogada + " jogadas");
} else {
    console.log("Derrota! Acabaram as jogadas e o robô parou na posição " + posicao);
}

// 12 - reconexao com tempo de espera dobrando
console.log("--- 12 ---");
let espera = 1;
let tempoTotal = 0;
let tentativas = 0;
while (tempoTotal <= 30) {
    tentativas++;
    console.log("Tentativa " + tentativas + " falhou. Aguardando " + espera + "s");
    tempoTotal += espera;
    espera *= 2;
}
console.log("Timeout. Conexão abortada após " + tentativas + " tentativas.");
