/* SONS */
const somTecla = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
const somErro = new Audio('https://assets.mixkit.co/active_storage/sfx/2797/2797-preview.mp3');
const somVitoria = new Audio('https://assets.mixkit.co/active_storage/sfx/3003/3003-preview.mp3');

/* CONFIGURAÇÕES DE SOM */
let configSom = JSON.parse(localStorage.getItem('configSom') || JSON.stringify({
    teclaHabilitado: true,
    erroHabilitado: true,
    vitoriaHabilitado: true,
    volumeTecla: 0.5,
    volumeErro: 0.5,
    volumeVitoria: 0.5,
    somGlobal: true
}));

// Aplicar configurações iniciais
somTecla.volume = configSom.volumeTecla;
somErro.volume = configSom.volumeErro;
somVitoria.volume = configSom.volumeVitoria;

/* FUNÇÕES DE SOM */
function reproduzirSom(som, tipo) {
    if (!configSom.somGlobal) return;
    
    const habilitado = configSom[tipo + 'Habilitado'];
    if (!habilitado) return;
    
    try {
        som.currentTime = 0;
        som.play().catch(() => {});
    } catch (e) {}
}

function atualizarConfigSom() {
    localStorage.setItem('configSom', JSON.stringify(configSom));
}

function inicializarControlesSom() {
    const settingsBtn = document.getElementById('settings-btn');
    const settingsPanel = document.getElementById('settings-panel');
    const closeSettings = document.getElementById('close-settings');

    // Mostrar botão após carregamento (apenas se existir)
    if (settingsBtn) {
        setTimeout(() => settingsBtn.style.display = 'block', 1000);
    }

    // Toggle do painel (apenas se existir)
    if (settingsBtn && settingsPanel) {
        settingsBtn.addEventListener('click', () => {
            settingsPanel.style.display = settingsPanel.style.display === 'none' ? 'block' : 'none';
        });
    }

    if (closeSettings && settingsPanel) {
        closeSettings.addEventListener('click', () => {
            settingsPanel.style.display = 'none';
        });
    }

    // Toggles de som
    document.getElementById('som-tecla-toggle').addEventListener('change', (e) => {
        configSom.teclaHabilitado = e.target.checked;
        atualizarConfigSom();
    });

    document.getElementById('som-erro-toggle').addEventListener('change', (e) => {
        configSom.erroHabilitado = e.target.checked;
        atualizarConfigSom();
    });

    document.getElementById('som-vitoria-toggle').addEventListener('change', (e) => {
        configSom.vitoriaHabilitado = e.target.checked;
        atualizarConfigSom();
    });

    // Sliders de volume
    document.getElementById('volume-tecla').addEventListener('input', (e) => {
        configSom.volumeTecla = e.target.value / 100;
        somTecla.volume = configSom.volumeTecla;
        document.getElementById('tecla-valor').textContent = e.target.value;
        atualizarConfigSom();
    });

    document.getElementById('volume-erro').addEventListener('input', (e) => {
        configSom.volumeErro = e.target.value / 100;
        somErro.volume = configSom.volumeErro;
        document.getElementById('erro-valor').textContent = e.target.value;
        atualizarConfigSom();
    });

    document.getElementById('volume-vitoria').addEventListener('input', (e) => {
        configSom.volumeVitoria = e.target.value / 100;
        somVitoria.volume = configSom.volumeVitoria;
        document.getElementById('vitoria-valor').textContent = e.target.value;
        atualizarConfigSom();
    });

    // Toggle global de sons
    document.getElementById('som-todos-toggle').addEventListener('change', (e) => {
        configSom.somGlobal = !e.target.checked;
        atualizarConfigSom();
    });

    // Sincronizar valores iniciais
    document.getElementById('som-tecla-toggle').checked = configSom.teclaHabilitado;
    document.getElementById('som-erro-toggle').checked = configSom.erroHabilitado;
    document.getElementById('som-vitoria-toggle').checked = configSom.vitoriaHabilitado;
    document.getElementById('som-todos-toggle').checked = !configSom.somGlobal;
    document.getElementById('volume-tecla').value = configSom.volumeTecla * 100;
    document.getElementById('volume-erro').value = configSom.volumeErro * 100;
    document.getElementById('volume-vitoria').value = configSom.volumeVitoria * 100;
    document.getElementById('tecla-valor').textContent = Math.round(configSom.volumeTecla * 100);
    document.getElementById('erro-valor').textContent = Math.round(configSom.volumeErro * 100);
    document.getElementById('vitoria-valor').textContent = Math.round(configSom.volumeVitoria * 100);
}

// Inicializar controles de som quando DOM carregado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarControlesSom);
} else {
    inicializarControlesSom();
}
