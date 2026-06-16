/* Funções de UI extraídas */

/* FUNÇÕES DE NAVEGAÇÃO ENTRE TELAS */
function irParaTelaDojogo() {
    document.getElementById('tela-inicial').style.display = 'none';
    document.getElementById('tela-jogo').style.display = 'block';
    document.querySelector('.header').style.display = 'none';
    // Limpar conteúdo anterior do main
    const main = document.querySelector('main.game-container');
    if (main) main.innerHTML = '';
}

function voltarParaTelainicial() {
    document.getElementById('tela-jogo').style.display = 'none';
    document.getElementById('tela-inicial').style.display = 'block';
    document.querySelector('.header').style.display = 'block';
    // Limpar conteúdo do jogo
    const main = document.querySelector('main.game-container');
    if (main) main.innerHTML = '';
    resetarJogo();
}

/* RESETAR JOGO */
function resetarJogo() {
    if (timer) clearInterval(timer);
    acertos = 0;
    erros = 0;
    tempoInicio = null;
    pausado = false;
    pausedAt = null;
    jogoAtivo = false;

    const input = document.querySelector(".input-digitacao");
    if (input) input.value = "";
    if (input) input.disabled = false;

    document.querySelectorAll(".texto-alvo span").forEach(span => {
        span.classList.remove("correto", "errado", "atual");
    });

    const els = ["tempo", "wpm", "precisao"];
    els.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = id === "precisao" ? "100" : "0";
    });
}

// Botão iniciar principal
const startBtn = document.querySelector('.start-button');
if (startBtn) {
    startBtn.addEventListener('click', () => {
        irParaTelaDojogo();
        criarTelaNiveis();
    });
}

// Botão do menu de Treinos (header)
const trainingMenuBtn = document.getElementById('training-menu-btn');
if (trainingMenuBtn) {
    trainingMenuBtn.addEventListener('click', () => {
        window.location.href = 'training.html';
    });
}

/* FUNÇÃO PARA CALCULAR ESTRELAS */
function calcularEstrelas(wpm, precisao, requiredWpm = 40, requiredPrecision = 90) {
    let estrelas = 1;
    
    // 2 estrelas: atingiu os requisitos básicos
    if (precisao >= requiredPrecision && wpm >= requiredWpm) {
        estrelas = 2;
    }
    
    // 3 estrelas: excelente desempenho
    if (precisao >= requiredPrecision + 5 && wpm >= requiredWpm + 10) {
        estrelas = 3;
    }
    
    return estrelas;
}

function gerarStrelasHTML(numEstrelas) {
    let html = '<div class="stars-container">';
    for (let i = 0; i < 3; i++) {
        if (i < numEstrelas) {
            html += `<span class="star filled" style="animation-delay: ${i * 0.2}s;">★</span>`;
        } else {
            html += `<span class="star empty" style="animation-delay: ${i * 0.2}s;">☆</span>`;
        }
    }
    html += '</div>';
    return html;
}

/* MODAL DE VITÓRIA */
function mostrarModal({ wpm, precisao, tempo }) {
    const proximoSubnivel = subnitelAtual ? subnitelAtual.numero + 1 : null;
    const nivelKey = Object.keys(niveis).find(k => niveis[k] === nivelAtual);
    const temProximoSubnivel = !nivelAtual.infinito && proximoSubnivel && proximoSubnivel <= 20 && proximoSubnivel <= progresso.subnivelDesbloqueado[nivelKey];
    
    const requiredWpm = subnitelAtual?.requiredWpm || 40;
    const requiredPrecision = subnitelAtual?.requiredPrecision || 90;
    const numEstrelas = calcularEstrelas(wpm, precisao, requiredWpm, requiredPrecision);
    const strelasHTML = gerarStrelasHTML(numEstrelas);

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="border-top: 8px solid ${nivelAtual.cor};">
            <div class="stars-wrapper">
                ${strelasHTML}
            </div>
            <h2>🎉 Vitória Épica!</h2>
            ${subnitelAtual ? `<p class="subnivel-info">Subnível ${subnitelAtual.numero}/20 ✓</p>` : ''}
            
            <div class="stats-modal">
                <div class="stat-box">
                    <span class="stat-icon">⚡</span>
                    <span class="stat-label">WPM</span>
                    <span class="stat-value">${wpm}</span>
                </div>
                <div class="stat-box">
                    <span class="stat-icon">✓</span>
                    <span class="stat-label">Precisão</span>
                    <span class="stat-value">${precisao}%</span>
                </div>
                <div class="stat-box">
                    <span class="stat-icon">⏱️</span>
                    <span class="stat-label">Tempo</span>
                    <span class="stat-value">${tempo}s</span>
                </div>
                <div class="stat-box">
                    <span class="stat-icon">🏆</span>
                    <span class="stat-label">Melhor</span>
                    <span class="stat-value">${progresso.melhorWpm.geral}</span>
                </div>
            </div>
            
            <div class="botoes">
                ${temProximoSubnivel ? `<button id="proximo-subnivel" class="btn-proximo">Próximo Subnível →</button>` : ''}
                <button id="nova-rodada" class="btn-rodada">Nova Rodada</button>
                <button id="voltar-niveis" class="btn-voltar-modal">Voltar aos Níveis</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.background = nivelAtual.cor + '15';

    if (temProximoSubnivel) {
        document.getElementById('proximo-subnivel').onclick = () => {
            modal.remove();
            document.body.style.background = '';
            resetarJogo();
            subnitelAtual = nivelAtual.subniveis[proximoSubnivel - 1];
            // Atualizar o título do jogo com o novo número de subnível
            const gameTitle = document.querySelector('.game-title');
            if (gameTitle) {
                gameTitle.textContent = `${nivelAtual?.nome || 'Custom'} - Subnível ${subnitelAtual.numero}`;
            }
            carregarTexto();
            iniciarJogo();
        };
    }

    document.getElementById('nova-rodada').onclick = () => {
        modal.remove();
        document.body.style.background = '';
        resetarJogo();
        carregarTexto();
        iniciarJogo();
    };

    document.getElementById('voltar-niveis').onclick = () => {
        modal.remove();
        document.body.style.background = '';
        resetarJogo();
        document.querySelector('.game-area')?.remove();
        criarTelaNiveis();
    };
}

/* CRIAR TELA DE NÍVEIS */
function criarTelaNiveis() {
    main.innerHTML = '';
    const secao = document.createElement("section");
    secao.className = "selecao-niveis";
    secao.innerHTML = `
        <div class="game-header">
            <button id="voltar-inicial" class="btn-voltar">← Voltar</button>
            <h2 id="nivel-titulo">Selecione um Nível</h2>
        </div>
        <div class="cards">
            ${Object.keys(niveis).map(key => {
                const desbloqueado = progresso.subnivelDesbloqueado[key] || 0;
                const progresso_pct = Math.round((desbloqueado / 20) * 100);
                const rodadas = progresso.rodadas[key] || 0;
                const melhorWpm = progresso.melhorWpm[key] || 0;
                const icons = ['🟦', '🟨', '🟥', '🟧'];
                const icon = icons[Object.keys(niveis).indexOf(key)] || '⭐';
                return `
                <div class="card-nivel" data-nivel="${key}" style="border-top: 4px solid ${niveis[key].cor}">
                    <div class="card-header">
                        <span class="card-icon">${icon}</span>
                        <h3>${niveis[key].nome}</h3>
                    </div>
                    <div class="progress-section">
                        <div class="progress-label">Progresso: ${desbloqueado}/20</div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progresso_pct}%; background-color: ${niveis[key].cor};"></div>
                        </div>
                    </div>
                    <div class="stats-section">
                        <div class="stat">
                            <span class="stat-label">Rodadas</span>
                            <span class="stat-value">${rodadas}</span>
                        </div>
                        <div class="stat">
                            <span class="stat-label">Melhor WPM</span>
                            <span class="stat-value">${melhorWpm}</span>
                        </div>
                    </div>
                    <button class="btn-selecionar">Selecionar Subnível</button>
                </div>
            `}).join("")}
            <div class="card-nivel card-custom" data-nivel="custom" style="border-top: 4px solid #a78bfa">
                <div class="card-header">
                    <span class="card-icon">✨</span>
                    <h3>Custom / Infinito</h3>
                </div>
                <p class="card-desc">Seu próprio texto ou prática sem fim</p>
                <button class="btn-selecionar">Começar</button>
            </div>
        </div>
    `;
    main.appendChild(secao);

    // Adicionar event listener ao botão voltar
    const voltarBtn = secao.querySelector('#voltar-inicial');
    if (voltarBtn) {
        voltarBtn.addEventListener('click', () => {
            voltarParaTelainicial();
        });
    }

    secao.querySelectorAll(".card-nivel button").forEach(btn => {
        btn.addEventListener("click", e => {
            const nivelKey = e.target.closest(".card-nivel").dataset.nivel;
            
            if (nivelKey === "custom") {
                secao.remove();
                const texto = prompt("Cole o texto para praticar (deixe vazio para modo infinito):", "");
                if (texto === null) {
                    criarTelaNiveis();
                    return;
                }
                nivelAtual = { nome: "Custom", cor: "#a78bfa", infinito: true };
                textoOriginal = texto.trim() || gerarTextoInfinito();
                textoComparacao = texto.trim() || textoOriginal;
                criarAreaJogo();
                const textoAlvo = document.querySelector(".texto-alvo");
                textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
                iniciarJogo();
            } else {
                // Mostrar tela de seleção de subníveis
                criarTelaSubniveis(nivelKey, secao);
            }
        });
    });
}

/* CRIAR TELA DE TREINOS (SEÇÃO PRINCIPAL) */
function criarTelaTreinos() {
    const secao = document.createElement('section');
    secao.className = 'selecao-treinos';
    secao.innerHTML = `
        <div class="treinos-header" style="text-align:center; margin-bottom:1.8rem;">
            <button id="voltar-home-treinos" class="btn btn-comeco">← Voltar</button>
            <h2 style="margin-top:0.6rem;">🎯 Área de Treinos</h2>
            <p style="color:var(--text-secondary); max-width:900px; margin:0.4rem auto;">Treinos especializados para melhorar posição das mãos, precisão e velocidade. Escolha um treino e personalize.</p>
        </div>
        <div class="treinos-grid">
            <div class="card-treino">
                <h3>⌨️ Treino de Dedilhado</h3>
                <p>Sequências para fixar o posicionamento dos dedos nas linhas do teclado.</p>
                <ul>
                    <li>Foco: posição das mãos</li>
                    <li>Duração: 2-5 minutos</li>
                </ul>
                <button class="btn btn-primary" id="start-dedilhado">Começar</button>
            </div>
            <div class="card-treino">
                <h3>📝 Treino de Palavras</h3>
                <p>Pratique palavras específicas.</p>
                <input id="training-words-main" placeholder="Digite palavras separadas por vírgula" style="width:100%; padding:0.6rem; border-radius:8px; margin:0.6rem 0; border:1px solid rgba(255,255,255,0.04); background:transparent; color:var(--text-primary);">
                <button class="btn btn-primary" id="start-palavras">Começar</button>
            </div>
            <div class="card-treino">
                <h3>📈 Dificuldade Progressiva</h3>
                <p>Treino que adapta a dificuldade conforme seu desempenho.</p>
                <ul>
                    <li>Ideal para sessões longas</li>
                    <li>Ativa progresso automático</li>
                </ul>
                <button class="btn btn-primary" id="start-progressiva">Começar</button>
            </div>
        </div>
    `;

    main.innerHTML = '';
    main.appendChild(secao);

    document.getElementById('voltar-home-treinos').addEventListener('click', () => {
        main.innerHTML = '';
        main.appendChild(document.querySelector('.game-intro'));
    });

    document.getElementById('start-dedilhado').addEventListener('click', () => {
        iniciarTreinoDedilhado();
    });

    document.getElementById('start-palavras').addEventListener('click', () => {
        const val = document.getElementById('training-words-main').value || '';
        const inputEl = document.getElementById('custom-words');
        if (inputEl) inputEl.value = val;
        iniciarTreinoPalavras();
    });

    document.getElementById('start-progressiva').addEventListener('click', () => {
        iniciarDificuldadeProgressiva();
    });
}

/* CRIAR TELA DE SELEÇÃO DE SUBNÍVEIS */
function criarTelaSubniveis(nivelKey, secaoAnterior) {
    const nivelObj = niveis[nivelKey];
    const desbloqueado = progresso.subnivelDesbloqueado[nivelKey];

    const secao = document.createElement("section");
    secao.className = "selecao-subniveis";
    secao.style.cssText = `
        animation: fadeIn 0.3s;
        padding: 2.5rem 1rem;
    `;
    // expose nivel color for CSS
    secao.style.setProperty('--nivel-cor', nivelObj.cor);
    secao.innerHTML = `
        <div class="subniveis-header" style="text-align:center; margin-bottom:2rem;">
            <button id="voltar-niveis-sub" class="btn btn-comeco" style="margin-bottom:1rem;">← Voltar</button>
            <h2 class="nivel-titulo" style="color:var(--nivel-cor);">📚 ${nivelObj.nome} - Subníveis</h2>
            <p class="subniveis-info" style="color:var(--text-secondary);">Você desbloqueou ${desbloqueado} de 20 subníveis</p>
        </div>
        <div class="grid-subniveis">
            ${Array.from({ length: 20 }, (_, i) => {
                const numero = i + 1;
                const estaDesbloqueado = numero <= desbloqueado;
                return `
                    <button class="btn-subnivel" data-subnivel="${numero}" ${estaDesbloqueado ? '' : 'disabled'}>
                        <div class="numero-subnivel">${estaDesbloqueado ? numero : '🔒'}</div>
                        <div class="criterios"></div>
                    </button>
                `;
            }).join("")}
        </div>
    `;

    main.innerHTML = '';
    main.appendChild(secao);

    // Preencher critérios e adicionar handlers dos botões de subnível
    secao.querySelectorAll('.btn-subnivel').forEach(btn => {
        const numero = parseInt(btn.dataset.subnivel, 10);
        const sub = nivelObj.subniveis[numero - 1];
        const critEl = btn.querySelector('.criterios');
        if (critEl && sub) {
            critEl.textContent = `Requer: ${sub.requiredWpm} WPM • ${sub.requiredPrecision}% precisão`;
        }

        btn.addEventListener('click', (e) => {
            if (btn.disabled) {
                // mostrar motivo professional
                alert(`Subnível ${numero} bloqueado. Requer ${sub.requiredWpm} WPM e ${sub.requiredPrecision}% de precisão para desbloquear.`);
                return;
            }

            // iniciar subnível selecionado
            secao.remove();
            nivelAtual = nivelObj;
            subnitelAtual = sub;
            nivelKeyAtual = nivelKey;
            criarAreaJogo();
            carregarTexto();
            iniciarJogo();
        });
    });

    // Botão voltar
    document.getElementById('voltar-niveis-sub').addEventListener('click', () => {
        if (secaoAnterior) {
            main.innerHTML = '';
            main.appendChild(secaoAnterior);
        } else {
            criarTelaNiveis();
        }
    });
}

function criarAreaJogo() {
    const secao = document.createElement("section");
    secao.className = "game-area";

    secao.innerHTML = `
        <!-- NAVBAR FIXA NO TOPO -->
        <nav class="game-navbar-top">
            <button id="voltar-niveis-btn" class="btn-voltar">
                ← Voltar aos Subníveis
            </button>

            <div class="title-center">
                <h2 class="game-title">${nivelAtual?.nome || 'Custom'} 
                    ${subnitelAtual ? `<span class="subnivel-tag">• Subnível ${subnitelAtual.numero}</span>` : ''}
                </h2>
            </div>

            <!-- Stats dentro da navbar -->
            <div class="stats-container">
                <div class="stat-item">
                    <span class="stat-icon">⏱️</span>
                    <span class="stat-label">Tempo</span>
                    <span class="stat-value" id="tempo">0</span>
                    <span class="stat-unit">s</span>
                </div>
                <div class="stat-item">
                    <span class="stat-icon">⚡</span>
                    <span class="stat-label">WPM</span>
                    <span class="stat-value" id="wpm">0</span>
                </div>
                <div class="stat-item">
                    <span class="stat-icon">✓</span>
                    <span class="stat-label">Precisão</span>
                    <span class="stat-value" id="precisao">100</span>
                    <span class="stat-unit">%</span>

                </div>
                 <!-- Botões de ação -->
            <div class="buttons-area">
                <button id="pause-rodada" class="btn btn-primary">
                    ⏸️ Pausar
                </button>
                <button id="reiniciar-rodada" class="btn btn-secondary">
                    🔄 Reiniciar
                </button>
            </div>
            </div>

           
        </nav>

        <!-- CONTEÚDO PRINCIPAL -->
        <div class="game-content">
            <div class="texto-display-area">
                <p class="texto-label">📝 Texto para Digitar:</p>
                <div class="texto-alvo"></div>
            </div>

            <div class="input-area">
                <input type="text" class="input-digitacao" autocomplete="off" 
                       placeholder="Clique aqui e comece a digitar...">
            </div>

            <div class="keyboard-display">
                <p class="keyboard-label">⌨️ Teclas Digitadas (Visualização):</p>
                <div id="keyboard-visual" class="keyboard-visual"></div>
            </div>
        </div>
    `;

    main.appendChild(secao);

    document.getElementById("reiniciar-rodada").addEventListener("click", () => {
        if (confirm("Deseja reiniciar esta rodada?")) {
            resetarJogo();
            // Recarrega o texto atual (mantém o mesmo texto da rodada)
            const textoAlvo = document.querySelector(".texto-alvo");
            textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
            iniciarJogo();
        }
    });
    document.getElementById("pause-rodada").addEventListener("click", () => {
        togglePause();
    });
    document.getElementById("voltar-niveis-btn").addEventListener("click", (e) => {
        e.preventDefault();
        if (confirm('Voltar aos subníveis? Sua rodada atual será perdida.')) {
            resetarJogo();
            document.querySelector('.game-area')?.remove();
            criarTelaSubniveis(nivelKeyAtual, null);
        }
    });
}

function carregarTexto() {
    const subnivel = subnitelAtual;
    const i = Math.floor(Math.random() * subnivel.textos.length);
    textoOriginal = subnivel.textos[i];
    textoComparacao = subnivel.textosComparacao[i];
    const textoAlvo = document.querySelector(".texto-alvo");
    textoAlvo.innerHTML = textoOriginal.split('').map(letra => `<span>${letra}</span>`).join('');
}

function gerarTextoInfinito() {
    const todos = [...niveis.facil.textosComparacao, ...niveis.medio.textosComparacao, ...niveis.dificil.textosComparacao];
    let texto = "";
    for (let i = 0; i < 15; i++) { // mais longo para prática real
        texto += todos[Math.floor(Math.random() * todos.length)] + " ";
    }
    return texto.trim();
}

/* FUNÇÕES DO TECLADO VISUAL */
function criarTecladoVisual() {
    const teclado = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
    ];
    
    const keyboardVisual = document.getElementById('keyboard-visual');
    if (!keyboardVisual) return;
    
    keyboardVisual.innerHTML = '';
    teclado.forEach((linha, idx) => {
        const linhaEl = document.createElement('div');
        linhaEl.className = 'keyboard-row';
        linhaEl.style.marginLeft = idx === 1 ? '1.5rem' : idx === 2 ? '3rem' : '0';
        
        linha.forEach(tecla => {
            const teclaEl = document.createElement('div');
            teclaEl.className = 'keyboard-key';
            teclaEl.id = `key-${tecla.toLowerCase()}`;
            teclaEl.textContent = tecla;
            teclaEl.title = tecla;
            linhaEl.appendChild(teclaEl);
        });
        
        keyboardVisual.appendChild(linhaEl);
    });
}

function destacarTecla(letra) {
    const tecla = document.getElementById(`key-${letra.toLowerCase()}`);
    if (tecla) {
        tecla.classList.add('ativa');
        setTimeout(() => {
            tecla.classList.remove('ativa');
        }, 200);
    }
}
