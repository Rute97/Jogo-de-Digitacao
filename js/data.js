/* Dados e configurações compartilhadas */


let ultimaImagemIndex = -1;
/* NÍVEIS COM SUBNÍVEIS */
/* NÍVEIS COM SUBNÍVEIS - Versão Profissional */
const criarSubniveis = (textos, textosComparacao, baseWpm = 15, basePrec = 90, stepWpm = 1, stepPrec = 0) => {
    const subniveis = [];
    for (let i = 0; i < 20; i++) {
        subniveis.push({
            numero: i + 1,
            textos: textos,
            textosComparacao: textosComparacao,
            requiredWpm: baseWpm + i * stepWpm,
            requiredPrecision: basePrec + Math.floor(i / 4) * stepPrec   // aumenta precisão mais rápido
        });
    }
    return subniveis;
};

const niveis = {
    facil: { 
        nome: "Fácil", 
        cor: "#4ade80",
        subniveis: criarSubniveis(
            [
                // 1-4: Home Row
                "I need a taxi, a bus or a train, where is the car?",
                "I need ariport to chicago, where is the bus to salvador",
                "Where do you from? I am from mozambique. ",
                "How are you? I am great thanks and you? I am good",
                "What is your adress? What is your phone number?",

                // 5-8: Top Row + Bottom Row
                "I need job bay, ",
                "This very good school. Ana what do you spek language?",
                "Are you a detest? No, I am at artist",
                "the quick brown fox jumps over the lazy dog",

                // 9-12: Números
                "Oh, you work in new york to",
                "I work here in hospital",
                "My friend vina is artist and teacher",
                "She is tall, is she your doughter?",

                // 13-16: Símbolos básicos + Mistura
                "Where do live? I live in Maputo with my mother",
                "What is your frist name? my last name?",
                "You work at a big supermarket ",
                "I am your doughter mother, rigth?",

                // 17-20: Mistura inicial
                "I need job in a hotel or in a supermarket",
                "The jeans is expensive, i dont have many",
                "I want black hat and white shoes more expensive",
                "I want coffee with mill please, I need wather and drink"
            ],
            [ /* mesmos textos com acentuação */ 
                "I need red shirts and white hat",
                "what is favorite pants? my favorite pants are black pants",
                "asdf ;lkj asdf ;lkj asdf ;lkj",
                "a s d f   j k l ;   a s d f   j k l ;",

                "qwert yuiop qwer tyui op",
                "zxcv bnm zxcvbnm z x c v b n m",
                "q a z w s x e d c r f v t g b",
                "the quick brown fox jumps over the lazy dog",

                "1234567890 0987654321 1234 5678 90",
                "Ano 2026 telefone 84 567 890",
                "12 34 56 78 90 10 20 30 40 50",
                "A sala tem 15 mesas e 42 cadeiras.",

                "test@example.com contato@exemplo.co.mz",
                "https://www.google.com https://example.com",
                "Valor: R$ 2.350,75   Preço: MZN 89,90",
                "Senha@2026! Código#4582% (teste)",

                "Hoje é dia 17/05/2026. Temperatura: 28ºC.",
                "Maria comprou 3 kg de arroz por R$ 12,90.",
                "O carro tem placa ABC-4582 e custa $18.500.",
                "!@#$%^&*()_+-=[]{}|;':\",./<>?"
            ],
        15, 92, 1.2, 0)
    },

    medio: { 
        nome: "Médio", 
        cor: "#60a5fa",
        subniveis: criarSubniveis(
            [
                "A persistência é mais importante que o talento natural.",
                "Programar exige prática constante, dedicação e atenção aos detalhes técnicos.",
                "Quanto mais você pratica, mais rápida e precisa fica a sua digitação.",
                "O desenvolvimento web moderno utiliza HTML, CSS e JavaScript.",
                "Moçambique é um país rico em cultura, história e recursos naturais.",
                "A inteligência artificial está revolucionando muitas indústrias.",
                "Em 2026, a tecnologia continua evoluindo em ritmo acelerado.",
                "Estudar todos os dias é o segredo para dominar qualquer habilidade."
            ],
            [ /* mesmos textos acima com acentuação correta */ 
                "A persistência é mais importante que o talento natural.",
                "Programar exige prática constante, dedicação e atenção aos detalhes técnicos.",
                "Quanto mais você pratica, mais rápida e precisa fica a sua digitação.",
                "O desenvolvimento web moderno utiliza HTML, CSS e JavaScript.",
                "Moçambique é um país rico em cultura, história e recursos naturais.",
                "A inteligência artificial está revolucionando muitas indústrias.",
                "Em 2026, a tecnologia continua evoluindo em ritmo acelerado.",
                "Estudar todos os dias é o segredo para dominar qualquer habilidade."
            ],
        28, 94, 1.5, 0.5)
    },

    dificil: { 
        nome: "Difícil", 
        cor: "#f87171",
        subniveis: criarSubniveis(
            [
                "A criptografia quântica representa um grande avanço na segurança da informação.",
                "Os algoritmos de machine learning precisam de otimização e validação cruzada.",
                "Embora a teoria seja importante, a prática constante é o que realmente desenvolve velocidade.",
                "Desenvolvedores full-stack dominam frontend, backend, bancos de dados e DevOps.",
                "A globalização trouxe oportunidades incríveis, mas também desafios complexos.",
                "Digite com precisão: @ # $ % & * ( ) _ + { } | : \" < > ? / \\ ~ `",
                "Preço final: R$ 12.458,90 | Imposto: 17,5% | Desconto: 8%",
                "URL: https://app.runcross.com/dashboard?user=4582&token=abc123XYZ"
            ],
            [ /* versão correta com acentos */ 
                "A criptografia quântica representa um grande avanço na segurança da informação.",
                "Os algoritmos de machine learning precisam de otimização e validação cruzada.",
                "Embora a teoria seja importante, a prática constante é o que realmente desenvolve velocidade.",
                "Desenvolvedores full-stack dominam frontend, backend, bancos de dados e DevOps.",
                "A globalização trouxe oportunidades incríveis, mas também desafios complexos.",
                "Digite com precisão: @ # $ % & * ( ) _ + { } | : \" < > ? / \\ ~ `",
                "Preço final: R$ 12.458,90 | Imposto: 17,5% | Desconto: 8%",
                "URL: https://app.runcross.com/dashboard?user=4582&token=abc123XYZ"
            ],
        38, 95, 1.8, 0.5)
    }
};

/* PROGRESSO */
let progresso = JSON.parse(localStorage.getItem('runcrossProgresso') || JSON.stringify({
    melhorWpm: { geral: 0, facil: 0, medio: 0, dificil: 0, custom: 0 },
    mediaWpm: { facil: [], medio: [], dificil: [], custom: [] },
    rodadas: { facil: 0, medio: 0, dificil: 0, custom: 0 },
    subnivelDesbloqueado: { facil: 1, medio: 1, dificil: 1 },
    rodadasPorSubnivel: { facil: {}, medio: {}, dificil: {} },
    historico: []
}));

/* VARIÁVEIS DE JOGO */
let nivelAtual = null;
let nivelKeyAtual = null;
let subnitelAtual = null;
let textoOriginal = "";
let textoComparacao = "";
let acertos = 0;
let erros = 0;
let tempoInicio = null;
let timer = null;
let jogoAtivo = false;
let pausado = false;
let pausedAt = null;

/* DOM */
const botaoIniciar = document.querySelector(".start-button");
const areaIntro = document.querySelector(".game-intro");
const main = document.querySelector("main.game-container");
