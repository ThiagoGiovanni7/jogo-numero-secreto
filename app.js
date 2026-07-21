
// Referenciando o titulo e paragrafo do html por uma função para minimizar o código
let listaNumeroSorteado = []; //lista 
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
console.log(numeroSecreto);
let tentativas = 1;

function exibirTextoTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2}); // habilitando a leitura com voz através da biblioteca 
    // https://code.responsivevoice.org/responsivevoice.js
}

function mensagemInicial(){
    exibirTextoTela('h1', 'Jogo do número secreto');
    exibirTextoTela('p', 'Escolha um número entre 1 e 10');
}
mensagemInicial();


//Atribuindo uma função ao botão
function verificarChute() {
    let chute = document.querySelector('input').value; //guardando o valor digitado pelo usuário

    if (chute == numeroSecreto){
        exibirTextoTela('h1','Você acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'; // condição para exibir palavra no plural ou não
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`; // mostrar descrição de sucesso
        exibirTextoTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled'); //habilitar o botão reiniciar
    } 
    else{
        if (chute > numeroSecreto){
            exibirTextoTela('p','O número secreto é menor.');
        }
        else{
            exibirTextoTela('p','O número secreto é maior.');
        }
        tentativas++; //incremento das tentativas para mapeamento dos chutes
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1); // gerar numero aleatorio
    let quantidadeElementosLista = listaNumeroSorteado.length; // consultar o tamanho da lista

    if(quantidadeElementosLista == numeroLimite){
        listaNumeroSorteado = []; // caso chegue na quantidade maxima limpamos a lista
    }

    if (listaNumeroSorteado.includes(numeroEscolhido)){ // include para verificar se o número já foi escolhido
        return gerarNumeroAleatorio();
    }
    else{
        listaNumeroSorteado.push(numeroEscolhido); // adicionar o item ao final da lista
        console.log(listaNumeroSorteado);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = ''; // limpar o campo
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true); //ao clicar no reiniciar o jogo deixar o campo desabilitado
}


/* Desafios
let desafio = document.querySelector('h1');
desafio.innerHTML = "Hora do Desafio";

function verificarChute() {
    console.log('O botão foi clicado');
}

function verificarChute() {
    alert('Eu amo JS');
}


function verificarChute() {
    let cidade = prompt("Digite o nome de uma cidade:");
    alert(`Estive em ${cidade} e lembrei de você`);
}


function verificarChute() {
    let numero1 = parseInt(prompt("Digite um número:"));
    let numero2 = parseInt(prompt("Digite outro número:"));
    let soma = numero1 + numero2;
    alert(`A soma dos número é: ${soma}`)

}
    


function texto(){
    console.log("Olá mundo");
}
texto();

function nome(){
    let nome = "Thiago";
    console.log(`Olá ${nome}`);
}
nome();

//Calculando a média de 3 números
function calcularMedia(numero1, numero2, numero3) {
    return (numero1 + numero2 + numero3) / 3;
}
let resultado = calcularMedia(3, 3, 3);
console.log(resultado);

// Qual numero é maior
function encontrarMaior(numero1, numero2) {
    return numero1 > numero2 ? numero1 : numero2;
}
let maior = encontrarMaior(5, 10);
console.log(maior);

//Multiplicando um numero por ele mesmo
function numero(numero){
    return numero * numero;
}
let valor = numero(5);
console.log(valor);


// calculando imc
function IMC(altura, peso){
    return peso / (altura * altura);
}
let valor = IMC(1.70, 77);
console.log(valor);

// convertendo real em dolar
function converter(real, dolar){
    return real * dolar;
}
let resultado = converter(10, 4.80);
console.log(resultado);

//calculando a tabulada do valor
function mostrarTabuada(numero) {
  for (let i = 1; i <= 10; i++) {
    let resultado = numero * i;
    console.log(`${numero} x ${i} = ${resultado}`);
  }
}
let numero = 8;
mostrarTabuada(numero);

let listaGenerica = [];
console.log(listaGenerica);

let listaProgramacao = ['JavaScript','C','C++', 'Kotlin','Python'];
console.log(listaProgramacao);

listaProgramacao.push('Java', 'Ruby', 'GoLang');
console.log(listaProgramacao);

let listaNomes = ['Thigas', 'Julia', 'Junior'];
console.log(listaNomes[2]);

*/