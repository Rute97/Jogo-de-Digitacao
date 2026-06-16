/* Treinos especializados */

// Dados para diferentes tipos de treino
const trainingTexts = {
    velocidade: [
        'A rápida raposa marrom salta sobre o cão preguiçoso.',
        'Digitação rápida melhora sua velocidade de digitação.',
        'Pratique todos os dias para melhorar suas habilidades.',
        'O treinamento consistente leva ao sucesso.'
    ],
    precisao: [
        'Precisão é mais importante que velocidade na digitação.',
        'Certifique-se que cada caractere está correto.',
        'Concentre-se na qualidade de suas digitações.',
        'Erros diminuem sua produtividade geral.'
    ],
    padroes: [
        'aaaa ssss dddd ffff jjjj kkkk llll ;;;;',
        'asdfasdfasdfasdf jkl;jkl;jkl;jkl;',
        'as df jk l; as df jk l;',
        'a s d f space j k l ;'
    ],
    numeros: [
        '1234567890 0987654321 1111 2222 3333',
        '42 84 126 168 210 252 294 336 378 420',
        '10 20 30 40 50 60 70 80 90 100',
        '123456 789012 345678 901234 567890'
    ],
    simbolos: [
        '!@#$%^&*() ()&^%$#@!',
        'test@example.com user.name@domain.co',
        '$100 €200 £300 ¥400',
        'https://example.com /path/to/file.txt'
    ],
    dedilhado: [
        'asdf jkl; asdf jkl; asdf jkl; asdf jkl;',
        'aaa sss ddd fff jjj kkk lll ;;;',
        'asdfgh jkl;\'\" asdfgh jkl;\'\"',
        'as df jk l; as df jk l;'
    ]
};

function iniciarTreinoDedilhado() {
    const texto = trainingTexts.dedilhado[Math.floor(Math.random() * trainingTexts.dedilhado.length)];
    
    nivelAtual = { nome: 'Treino de Dedilhado', cor: '#a78bfa', infinito: false };
    textoOriginal = texto;
    textoComparacao = texto;
    
    document.querySelector('.game-area')?.remove();
    criarAreaJogo();
    const textoAlvo = document.querySelector('.texto-alvo');
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
    iniciarJogo();
    
    const panel = document.getElementById('training-panel'); if (panel) panel.style.display = 'none';
}

function iniciarTreinoPalavras() {
    const palavrasInputEl = document.getElementById('training-words-input');
    const palavrasInput = palavrasInputEl ? palavrasInputEl.value : '';
    if (!palavrasInput.trim()) {
        alert('Digite algumas palavras separadas por vírgula!');
        return;
    }
    
    nivelAtual = { nome: 'Treino de Palavras', cor: '#3b82f6', infinito: false };
    textoOriginal = palavrasInput.trim();
    textoComparacao = palavrasInput.trim();
    
    document.querySelector('.game-area')?.remove();
    criarAreaJogo();
    const textoAlvo = document.querySelector('.texto-alvo');
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
    iniciarJogo();
}

function iniciarDificuldadeProgressiva() {
    nivelAtual = { nome: 'Progressiva', cor: '#f97316', infinito: true };
    
    const nivelDif = ['facil', 'medio', 'dificil'][Math.floor(progresso.melhorWpm.geral / 100)];
    const nivel = niveis[nivelDif] || niveis.facil;
    
    const i = Math.floor(Math.random() * nivel.textos.length);
    textoOriginal = nivel.textos[i];
    textoComparacao = nivel.textosComparacao[i];
    
    document.querySelector('.game-area')?.remove();
    criarAreaJogo();
    const textoAlvo = document.querySelector('.texto-alvo');
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
    iniciarJogo();
}

// Treino de Velocidade
function iniciarTreinoVelocidade() {
    const texto = trainingTexts.velocidade[Math.floor(Math.random() * trainingTexts.velocidade.length)];
    nivelAtual = { nome: 'Treino de Velocidade', cor: '#ec4899', infinito: false };
    textoOriginal = texto;
    textoComparacao = texto;
    
    document.querySelector('.game-area')?.remove();
    criarAreaJogo();
    const textoAlvo = document.querySelector('.texto-alvo');
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
    iniciarJogo();
}

// Treino de Precisão
function iniciarTreinoPrecisao() {
    const texto = trainingTexts.precisao[Math.floor(Math.random() * trainingTexts.precisao.length)];
    nivelAtual = { nome: 'Treino de Precisão', cor: '#06b6d4', infinito: false };
    textoOriginal = texto;
    textoComparacao = texto;
    
    document.querySelector('.game-area')?.remove();
    criarAreaJogo();
    const textoAlvo = document.querySelector('.texto-alvo');
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
    iniciarJogo();
}

// Treino de Padrões
function iniciarTreinoPadroes() {
    const texto = trainingTexts.padroes[Math.floor(Math.random() * trainingTexts.padroes.length)];
    nivelAtual = { nome: 'Treino de Padrões', cor: '#8b5cf6', infinito: false };
    textoOriginal = texto;
    textoComparacao = texto;
    
    document.querySelector('.game-area')?.remove();
    criarAreaJogo();
    const textoAlvo = document.querySelector('.texto-alvo');
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
    iniciarJogo();
}

// Treino de Números
function iniciarTreinoNumeros() {
    const texto = trainingTexts.numeros[Math.floor(Math.random() * trainingTexts.numeros.length)];
    nivelAtual = { nome: 'Treino de Números', cor: '#10b981', infinito: false };
    textoOriginal = texto;
    textoComparacao = texto;
    
    document.querySelector('.game-area')?.remove();
    criarAreaJogo();
    const textoAlvo = document.querySelector('.texto-alvo');
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
    iniciarJogo();
}

// Treino de Símbolos
function iniciarTreinoSimbolos() {
    const texto = trainingTexts.simbolos[Math.floor(Math.random() * trainingTexts.simbolos.length)];
    nivelAtual = { nome: 'Treino de Símbolos', cor: '#f59e0b', infinito: false };
    textoOriginal = texto;
    textoComparacao = texto;
    
    document.querySelector('.game-area')?.remove();
    criarAreaJogo();
    const textoAlvo = document.querySelector('.texto-alvo');
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
    iniciarJogo();
}

// Treino Aleatório
function iniciarTreinoAleatorio() {
    const tipos = Object.keys(trainingTexts).filter(t => t !== 'dedilhado');
    const tipoAleatorio = tipos[Math.floor(Math.random() * tipos.length)];
    const texto = trainingTexts[tipoAleatorio][Math.floor(Math.random() * trainingTexts[tipoAleatorio].length)];
    
    const nomesMap = {
        velocidade: 'Velocidade',
        precisao: 'Precisão',
        padroes: 'Padrões',
        numeros: 'Números',
        simbolos: 'Símbolos'
    };
    
    nivelAtual = { nome: `Treino Aleatório - ${nomesMap[tipoAleatorio]}`, cor: '#6366f1', infinito: false };
    textoOriginal = texto;
    textoComparacao = texto;
    
    document.querySelector('.game-area')?.remove();
    criarAreaJogo();
    const textoAlvo = document.querySelector('.texto-alvo');
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
    iniciarJogo();
}

// Sistema de Filtros
function inicializarFiltros() {
    const filterTags = document.querySelectorAll('.filter-tag');
    const searchInput = document.getElementById('training-search');
    
    filterTags.forEach(tag => {
        tag.addEventListener('click', () => {
            filterTags.forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            
            const filtro = tag.dataset.filter;
            filtrarCards(filtro);
        });
    });
    
    searchInput?.addEventListener('input', (e) => {
        const busca = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.training-card');
        
        cards.forEach(card => {
            const titulo = card.querySelector('h3').textContent.toLowerCase();
            const descricao = card.querySelector('p').textContent.toLowerCase();
            
            if (titulo.includes(busca) || descricao.includes(busca)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

function filtrarCards(filtro) {
    const cards = document.querySelectorAll('.training-card');
    
    cards.forEach(card => {
        if (filtro === 'todos') {
            card.style.display = '';
        } else {
            const dificuldade = card.dataset.difficulty;
            if (dificuldade === filtro) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

// Atualizar resumo de progresso
function atualizarResumoTreinos() {
    // Calcular estatísticas dos treinos
    const totalRodadas = Object.values(progresso.rodadas).reduce((a, b) => a + b, 0);
    const tempoEmMinutos = Object.values(progresso.mediaWpm).reduce((total, arr) => total + arr.length, 0);
    const melhorWpm = progresso.melhorWpm.geral || 0;
    
    // Calcular média de precisão (simplificado)
    const historicoRecente = progresso.historico.slice(-10);
    const mediaPrecisao = historicoRecente.length > 0
        ? Math.round(historicoRecente.reduce((sum, h) => sum + h.precisao, 0) / historicoRecente.length)
        : 0;
    
    const elTreinos = document.getElementById('treinos-total');
    const elTempo = document.getElementById('tempo-total');
    const elWpm = document.getElementById('melhor-wpm');
    const elPrecisao = document.getElementById('media-precisao');
    
    if (elTreinos) elTreinos.textContent = totalRodadas;
    if (elTempo) elTempo.textContent = tempoEmMinutos + 'h';
    if (elWpm) elWpm.textContent = melhorWpm;
    if (elPrecisao) elPrecisao.textContent = mediaPrecisao + '%';
}

// Inicializar quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    inicializarFiltros();
    atualizarResumoTreinos();
});
