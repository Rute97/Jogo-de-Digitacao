// ===== EXEMPLOS DE INTEGRAÇÃO COM AUTENTICAÇÃO =====

/**
 * EXEMPLO 1: Verificar se o usuário está autenticado antes de começar o jogo
 */
function startGameWithAuth() {
    if (!isUserAuthenticated()) {
        console.log('Usuário não autenticado');
        window.authManager.showAuthModal();
        return;
    }

    const currentUser = getCurrentUser();
    console.log(`Iniciando jogo para: ${currentUser.name}`);
    // Seu código para iniciar o jogo
}

/**
 * EXEMPLO 2: Salvar estatísticas do jogo com o UID do usuário
 */
async function saveGameStats(wpm, accuracy, time) {
    const currentUser = getCurrentUser();

    if (!currentUser) {
        console.warn('Usuário não autenticado. Estatísticas não serão salvas.');
        return;
    }

    try {
        const stats = {
            userId: currentUser.uid,
            wpm: wpm,
            accuracy: accuracy,
            time: time,
            timestamp: new Date().toISOString(),
            userName: currentUser.name,
            userEmail: currentUser.email
        };

        // Exemplo de salvar em localStorage (local)
        saveStatsLocally(stats);

        // TODO: Salvar em Firebase Firestore (quando implementado)
        // await saveStatsToFirebase(stats);

        console.log('Estatísticas salvas:', stats);
    } catch (error) {
        console.error('Erro ao salvar estatísticas:', error);
    }
}

/**
 * EXEMPLO 3: Obter token do usuário para requisições backend
 */
async function makeAuthenticatedRequest(url, options = {}) {
    try {
        // Obter token de autenticação
        const token = await window.authManager.getCurrentUserToken();

        if (!token) {
            throw new Error('Usuário não autenticado');
        }

        // Adicionar token ao header
        const headers = {
            ...options.headers,
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        };

        // Fazer requisição
        const response = await fetch(url, {
            ...options,
            headers
        });

        return await response.json();
    } catch (error) {
        console.error('Erro na requisição autenticada:', error);
        throw error;
    }
}

/**
 * EXEMPLO 4: Integrar com painel de estatísticas
 */
function displayUserStatsPanel() {
    const currentUser = getCurrentUser();

    if (!currentUser) {
        console.log('Usuário não autenticado');
        return;
    }

    const statsPanel = document.getElementById('stats-panel');
    if (!statsPanel) return;

    // Atualizar header do painel com informações do usuário
    const panelHeader = statsPanel.querySelector('.panel-header');
    if (panelHeader) {
        panelHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
                ${currentUser.photo ?
                    `<img src="${currentUser.photo}" alt="${currentUser.name}" 
                     style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid #0a46dd;">`
                    :
                    `<div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #0a46dd, #0834a8); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 16px;">${currentUser.name.charAt(0)}</div>`
                }
                <div>
                    <h3 style="margin: 0; color: white; font-size: 16px; font-weight: 600;">${currentUser.name}</h3>
                    <p style="margin: 0; color: #999; font-size: 12px;">${currentUser.email}</p>
                </div>
            </div>
            <h2>📊 Estatísticas</h2>
            <button class="close-panel">✕</button>
        `;
    }
}

/**
 * EXEMPLO 5: Verificar se email foi verificado
 */
function checkEmailVerification() {
    const currentUser = getCurrentUser();

    if (!currentUser) {
        return false;
    }

    if (!currentUser.emailVerified) {
        console.warn('E-mail ainda não foi verificado');
        // Você pode mostrar um banner pedindo para verificar o e-mail
        showEmailVerificationBanner();
        return false;
    }

    return true;
}

function showEmailVerificationBanner() {
    const banner = document.createElement('div');
    banner.style.cssText = `
        position: fixed;
        top: 60px;
        left: 0;
        right: 0;
        background: linear-gradient(90deg, #ff9500, #ff6b00);
        color: white;
        padding: 12px 20px;
        text-align: center;
        font-weight: 600;
        z-index: 1000;
        animation: slideDown 0.3s ease-out;
    `;
    banner.textContent = '⚠️ Verifique seu e-mail para ativar sua conta';
    document.body.appendChild(banner);

    setTimeout(() => {
        banner.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => banner.remove(), 300);
    }, 5000);
}

/**
 * EXEMPLO 6: Adicionar proteção de conteúdo premium
 */
function loadPremiumFeature(featureName) {
    const currentUser = getCurrentUser();

    if (!currentUser) {
        window.authManager.showAuthModal();
        return false;
    }

    // Verificar se usuário tem acesso (você pode adicionar lógica de premium)
    console.log(`Acessando recurso premium: ${featureName}`);
    return true;
}

/**
 * EXEMPLO 7: Integrar com formulário de treino
 */
function submitTrainingWithAuth(trainingData) {
    const currentUser = getCurrentUser();

    if (!currentUser) {
        console.warn('Usuário não autenticado. Treino não será salvo.');
        return;
    }

    const fullData = {
        ...trainingData,
        userId: currentUser.uid,
        userName: currentUser.name,
        userEmail: currentUser.email,
        createdAt: new Date().toISOString()
    };

    console.log('Treino com autenticação:', fullData);
    // Salvar no backend ou Firebase
}

/**
 * EXEMPLO 8: Listeners para mudanças de autenticação
 */
function setupAuthChangeListeners() {
    // Quando o usuário faz login
    const originalShowAuthModal = window.authManager.showAuthModal;
    window.authManager.showAuthModal = function() {
        console.log('Modal de autenticação aberto');
        // Pausar jogo se estiver rodando
        if (typeof pausarJogo === 'function') {
            pausarJogo();
        }
        originalShowAuthModal.call(this);
    };

    // Quando o usuário faz logout
    const originalLogout = window.authManager.logout;
    window.authManager.logout = async function() {
        console.log('Usuário fazendo logout');
        // Voltar à tela inicial
        if (typeof voltarHome === 'function') {
            voltarHome();
        }
        await originalLogout.call(this);
    };
}

/**
 * EXEMPLO 9: Sincronizar dados locais com servidor
 */
async function syncDataWithServer() {
    const currentUser = getCurrentUser();

    if (!currentUser) {
        console.log('Usuário não autenticado. Sincronização cancelada.');
        return;
    }

    try {
        // Obter dados locais
        const localStats = localStorage.getItem('game_stats');
        const token = await window.authManager.getCurrentUserToken();

        // Enviar para servidor
        const response = await fetch('/api/sync-stats', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: currentUser.uid,
                stats: JSON.parse(localStats || '{}')
            })
        });

        if (response.ok) {
            console.log('Dados sincronizados com sucesso');
        }
    } catch (error) {
        console.error('Erro ao sincronizar dados:', error);
    }
}

/**
 * EXEMPLO 10: Implementar auto-logout por inatividade
 */
function setupInactivityLogout(minutes = 30) {
    let inactivityTimer;

    function resetTimer() {
        clearTimeout(inactivityTimer);

        inactivityTimer = setTimeout(() => {
            if (isUserAuthenticated()) {
                console.log('Sessão expirada por inatividade');
                logoutUser();
                alert('Sua sessão expirou. Por favor, faça login novamente.');
            }
        }, minutes * 60 * 1000);
    }

    // Reset timer em atividades do usuário
    document.addEventListener('click', resetTimer);
    document.addEventListener('keypress', resetTimer);
    document.addEventListener('mousemove', resetTimer);

    // Iniciar timer
    resetTimer();
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    // Configurar listeners
    setupAuthChangeListeners();

    // Auto-logout após 30 minutos de inatividade
    setupInactivityLogout(30);

    // Verificar autenticação ao carregar
    if (isUserAuthenticated()) {
        displayUserStatsPanel();
    }
});

// Salvar em localStorage
function saveStatsLocally(stats) {
    const existing = JSON.parse(localStorage.getItem('user_stats') || '[]');
    existing.push(stats);
    localStorage.setItem('user_stats', JSON.stringify(existing));
}
