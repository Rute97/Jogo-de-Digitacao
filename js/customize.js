/* Customização: fonte e tema */
let customizacao = JSON.parse(localStorage.getItem('customizacao') || JSON.stringify({
    fontSize: 16,
    fontType: 'monospace',
    themeColor: 'red'
}));

function setFontSize(size) {
    customizacao.fontSize = size;
    document.documentElement.style.setProperty('--texto-alvo-size', size + 'px');
    const ta = document.querySelector('.texto-alvo'); if (ta) ta.style.fontSize = size + 'px';
    localStorage.setItem('customizacao', JSON.stringify(customizacao));
}

function setFontType(type) {
    customizacao.fontType = type;
    const font = type === 'monospace' ? 'Courier New, monospace' : 'Segoe UI, system-ui, sans-serif';
    const ta = document.querySelector('.texto-alvo'); if (ta) ta.style.fontFamily = font;
    localStorage.setItem('customizacao', JSON.stringify(customizacao));
}

function setThemeColor(color) {
    customizacao.themeColor = color;
    const colors = {
        red: '#e63946',
        blue: '#60a5fa',
        green: '#4ade80',
        purple: '#a78bfa',
        pink: '#ec4899',
        orange: '#f97316'
    };
    document.documentElement.style.setProperty('--accent', colors[color]);
    document.documentElement.style.setProperty('--accent-dark', colors[color] + 'dd');
    document.documentElement.style.setProperty('--accent-light', colors[color] + 'ff');
    localStorage.setItem('customizacao', JSON.stringify(customizacao));
}

// Tema (claro/escuro)
let temaAtual = localStorage.getItem('tema') || 'dark';
function aplicarTema(tema) {
    temaAtual = tema;
    if (tema === 'light') {
        document.body.classList.add('light-mode');
        const el = document.getElementById('theme-toggle'); if (el) el.innerHTML = '<svg class="icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6.76 4.84l-1.8-1.79L3.17 4.84l1.79 1.79 1.8-1.79zM1 13h3v-2H1v2zm10 9h2v-3h-2v3zm9-9v-2h-3v2h3zM6.76 19.16l1.79-1.79-1.79-1.8-1.79 1.8 1.79 1.79zM17.24 4.84l1.79-1.79-1.79-1.79-1.79 1.79 1.79 1.79zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>';
    } else {
        document.body.classList.remove('light-mode');
        const el = document.getElementById('theme-toggle'); if (el) el.innerHTML = '<svg class="icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
    localStorage.setItem('tema', tema);
}

// Aplicar customizações salvas quando DOM pronto
document.addEventListener('DOMContentLoaded', () => {
    setFontSize(customizacao.fontSize);
    setFontType(customizacao.fontType);
    setThemeColor(customizacao.themeColor);
    aplicarTema(temaAtual);
});

// Listeners das cores e tipos
document.querySelectorAll('.theme-color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        setThemeColor(btn.dataset.theme);
    });
});

document.querySelectorAll('input[name="font-type"]').forEach(radio => {
    radio.addEventListener('change', () => {
        setFontType(radio.value);
    });
});

// Toggle tema
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) themeToggle.addEventListener('click', () => {
    aplicarTema(temaAtual === 'dark' ? 'light' : 'dark');
});
