/* Lógica do jogo: cronômetro, input e pausa */
function iniciarCronometro() {
    if (!tempoInicio) tempoInicio = Date.now();
    timer = setInterval(() => {
        const decorrido = Math.floor((Date.now() - tempoInicio) / 1000);
        document.getElementById("tempo").textContent = decorrido;
        const minutos = decorrido / 60 || 0.01;
        const wpm = Math.round((acertos / 5) / minutos);
        document.getElementById("wpm").textContent = wpm;
    }, 200);
}

function ativarInput() {
    const input = document.querySelector(".input-digitacao");
    if (!input) return;
    input.focus();

    input.addEventListener("input", (e) => {
        if (!jogoAtivo) return;
        
        // Iniciar cronômetro apenas na primeira digitação
        if (!tempoInicio) {
            iniciarCronometro();
        }
        
        let valor = e.target.value;

        if (valor.length > textoComparacao.length) {
            valor = valor.slice(0, textoComparacao.length);
            input.value = valor;
        }

        acertos = 0;
        erros = 0;

        const spans = document.querySelectorAll(".texto-alvo span");
        spans.forEach((span, i) => {
            span.classList.remove("correto", "errado", "atual");
            if (i < valor.length) {
                if (normalizar(valor[i]) === normalizar(textoComparacao[i])) {
                    span.classList.add("correto");
                    acertos++;
                } else {
                    span.classList.add("errado");
                    erros++;
                    reproduzirSom(somErro, 'erro');
                }
            } else if (i === valor.length) {
                span.classList.add("atual");
            }
        });

        reproduzirSom(somTecla, 'tecla');

        // Destacar a tecla digitada no display visual
        if (valor.length > 0) {
            destacarTecla(valor[valor.length - 1]);
        }

        const precisao = (acertos + erros > 0) ? Math.round((acertos / (acertos + erros)) * 100) : 100;
        const elPrec = document.getElementById("precisao");
        if (elPrec) elPrec.textContent = precisao;

        if (normalizar(valor) === normalizar(textoComparacao)) {
            clearInterval(timer);
            jogoAtivo = false;
            reproduzirSom(somVitoria, 'vitoria');

            const tempoTotal = Math.floor((Date.now() - tempoInicio) / 1000);
            const minutos = tempoTotal / 60 || 0.01;
            const wpmFinal = Math.round((acertos / 5) / minutos);

            const key = nivelAtual && nivelAtual.infinito ? "custom" : Object.keys(niveis).find(k => niveis[k] === nivelAtual) || "custom";

            // Atualizar progresso
            progresso.rodadas[key] = (progresso.rodadas[key] || 0) + 1;
            progresso.mediaWpm[key].push(wpmFinal);
            if (wpmFinal > (progresso.melhorWpm[key] || 0)) progresso.melhorWpm[key] = wpmFinal;
            if (wpmFinal > progresso.melhorWpm.geral) progresso.melhorWpm.geral = wpmFinal;

            // Desbloquear próximo subnível se aplicável e se o jogador alcançou os critérios
            if (!nivelAtual.infinito && subnitelAtual) {
                const numSubnivel = subnitelAtual.numero;
                const nivelKey = Object.keys(niveis).find(k => niveis[k] === nivelAtual);
                if (numSubnivel === progresso.subnivelDesbloqueado[nivelKey]) {
                    const reqWpm = subnitelAtual.requiredWpm || 0;
                    const reqPrec = subnitelAtual.requiredPrecision || 0;
                    if (wpmFinal >= reqWpm && precisao >= reqPrec) {
                        if (progresso.subnivelDesbloqueado[nivelKey] < 20) {
                            progresso.subnivelDesbloqueado[nivelKey]++;
                        }
                    } else {
                        // não desbloqueia se não atingiu critérios
                    }
                }
            }

            progresso.historico.push({
                data: new Date().toLocaleDateString('pt-BR'),
                nivel: nivelAtual ? nivelAtual.nome : 'Custom',
                subnivel: subnitelAtual ? subnitelAtual.numero : undefined,
                wpm: wpmFinal,
                precisao,
                tempo: tempoTotal
            });
            if (progresso.historico.length > 50) progresso.historico.shift();

            localStorage.setItem('runcrossProgresso', JSON.stringify(progresso));

            mostrarModal({ wpm: wpmFinal, precisao, tempo: tempoTotal });
        }
    });
}

function iniciarJogo() {
    resetarJogo();
    jogoAtivo = true;
    criarTecladoVisual(); // Criar o display do teclado
    ativarInput();
}

function togglePause() {
    const input = document.querySelector('.input-digitacao');
    const btn = document.getElementById('pause-rodada');
    if (!pausado) {
        if (timer) clearInterval(timer);
        pausado = true;
        pausedAt = Date.now();
        jogoAtivo = false;
        if (input) input.disabled = true;
        if (btn) btn.textContent = 'Retomar';
    } else {
        pausado = false;
        jogoAtivo = true;
        if (pausedAt) {
            tempoInicio += (Date.now() - pausedAt);
            pausedAt = null;
        }
        if (btn) btn.textContent = 'Pausar';
        if (input) {
            input.disabled = false;
            input.focus();
        }
        iniciarCronometro();
    }
}

// Atalhos de teclado seguros: Shift+Space = pausar/retomar, Ctrl+Enter = reiniciar rodada
document.addEventListener('keydown', (e) => {
    // Ignore repeats
    if (e.repeat) return;

    const target = e.target;
    const isTyping = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || (target.classList && target.classList.contains('input-digitacao')));

    // Shift+Space (não ativa se o usuário estiver digitando para não interferir)
    if (e.key === ' ' && e.shiftKey) {
        if (!isTyping) {
            e.preventDefault();
            togglePause();
        }
        return;
    }

    // Ctrl+Enter para reiniciar (funciona mesmo com foco, mas evita conflito com simples Ctrl+R)
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (confirm('Deseja reiniciar esta rodada?')) {
            resetarJogo();
            if (typeof carregarTexto === 'function') carregarTexto();
            iniciarJogo();
        }
        return;
    }
});
