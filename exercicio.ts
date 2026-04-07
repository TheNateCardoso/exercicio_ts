// --- 1. DEFINIÇÃO DOS TIPOS (O "Contrato") ---

// Definimos como a função de multiplicação deve ser
type OperacaoMultiplicar = (num1: number, num2: number) => number;

// Definimos como a função de saudação deve ser
type FuncaoSaudar = (nome: string) => string;


// --- 2. IMPLEMENTAÇÃO DAS FUNÇÕES (A Lógica) ---

// Função de multiplicação usando o tipo definido acima
const multiplicar: OperacaoMultiplicar = (a, b) => {
    return a * b;
};

// Função de saudação usando o tipo definido acima
const saudar: FuncaoSaudar = (nome) => {
    return "Olá " + nome;
};


// --- 3. TESTANDO AS FUNÇÕES ---

const resultadoMatematico = multiplicar(5, 4);
const mensagemBoasVindas = saudar("Sakura");

console.log(resultadoMatematico);
console.log(mensagemBoasVindas);
