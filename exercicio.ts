// --- 1. DEFINIÇÕES DE TIPOS (CONTRATOS) ---

// Usamos Interface para a estrutura do Aluno (pode ser estendida no futuro)
interface IAluno {
    nome: string;
    nota: number;
}

// Usamos Type para as assinaturas das funções (lógica pura)
type OperacaoMatematica = (a: number, b: number) => number;
type SaudacaoEspecial = (nome: string) => string;


// --- 2. IMPLEMENTAÇÃO DA CLASSE ---

class Aluno implements IAluno {
    #nome: string;
    #nota: number;

    constructor(nome: string, nota: number) {
        this.#nome = nome;
        this.#nota = nota;
    }

    // Getters para satisfazer a interface IAluno e acessar os privados #
    get nome(): string { return this.#nome; }
    get nota(): number { return this.#nota; }
}


// --- 3. IMPLEMENTAÇÃO DOS UTILITÁRIOS ---

const multiplicar: OperacaoMatematica = (fatorA, fatorB) => fatorA * fatorB;

const saudar: SaudacaoEspecial = (nome) => `Olá ${nome}`;


// --- 4. EXECUÇÃO DO EXERCÍCIO ---

const listaAlunos: Aluno[] = [
    new Aluno('Sakura', 8),
    new Aluno('Naruto', 5),
    new Aluno('Sasuke', 9),
    new Aluno('Hinata', 10)
];

// Função que filtra e já saúda os aprovados
const processarAprovados = (alunos: Aluno[]): void => {
    const aprovados = alunos.filter(a => a.nota >= 6);
    
    aprovados.forEach(aluno => {
        const mensagem = saudar(aluno.nome);
        const notaDobrada = multiplicar(aluno.nota, 2); // Só para usar a função!
        console.log(`${mensagem}! Sua nota foi ${aluno.nota} (o dobro seria ${notaDobrada}).`);
    });
};

processarAprovados(listaAlunos);
