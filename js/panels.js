/* Painéis: achievements e stats, menus laterais */
function mostrarNotificacaoConquista(badgeId) {
    const badge = badges[badgeId];
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed; top: 20px; right: 20px; background: var(--bg-card);
        border: 2px solid var(--accent); padding: 1.5rem; border-radius: 8px;
        box-shadow: var(--shadow); z-index: 2000; animation: slideIn 0.3s;
    `;
    notif.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">${badge.emoji}</div>
        <strong>${badge.nome}</strong>
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0.5rem 0 0 0;">${badge.desc}</p>
    `;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 4000);
}

function verificarConquistas() {
    const bestWpm = progresso.melhorWpm.geral;
    const totalRodadas = Object.values(progresso.rodadas).reduce((a, b) => a + b, 0);
    
    [50, 100, 150, 200, 300].forEach(wpm => {
        if (bestWpm >= wpm && !conquistas.marcos['wpm' + wpm]) {
            conquistas.marcos['wpm' + wpm] = true;
            mostrarNotificacaoConquista('wpm' + wpm);
        }
    });
    
    [5, 10, 25, 50, 100].forEach(r => {
        if (totalRodadas >= r && !conquistas.rodadas['r' + r]) {
            conquistas.rodadas['r' + r] = true;
            mostrarNotificacaoConquista('r' + r);
        }
    });
    
    localStorage.setItem('conquistas', JSON.stringify(conquistas));
}

function atualizarAchievementsPanel() {
    const grid = document.getElementById('achievements-grid');
    if (!grid) return;
    grid.innerHTML = '';
    
    Object.entries(badges).forEach(([id, badge]) => {
        const unlocked = conquistas.marcos[id.replace(/^\d+/, 'wpm')] || 
                        conquistas.rodadas[id] || 
                        conquistas.perfeicao[id];
        
        const div = document.createElement('div');
        div.className = 'achievement-badge' + (unlocked ? ' unlocked' : '');
        div.innerHTML = `
            <div class="achievement-icon">${unlocked ? badge.emoji : '🔒'}</div>
            <div class="achievement-name">${badge.nome}</div>
        `;
        div.title = badge.desc;
        grid.appendChild(div);
    });
}

function atualizarStatsPanel() {
    const totalRodadas = Object.values(progresso.rodadas).reduce((a, b) => a + b, 0);
    const totalWpms = [
        ...progresso.mediaWpm.facil,
        ...progresso.mediaWpm.medio,
        ...progresso.mediaWpm.dificil,
        ...progresso.mediaWpm.custom
    ];
    const mediaWpm = totalWpms.length > 0 ? Math.round(totalWpms.reduce((a, b) => a + b) / totalWpms.length) : 0;
    
    const bestEl = document.getElementById('best-wpm'); if (bestEl) bestEl.textContent = progresso.melhorWpm.geral;
    const totalEl = document.getElementById('total-rounds'); if (totalEl) totalEl.textContent = totalRodadas;
    const avgEl = document.getElementById('avg-wpm'); if (avgEl) avgEl.textContent = mediaWpm;
    const timeEl = document.getElementById('total-time'); if (timeEl) timeEl.textContent = Math.round(totalWpms.length * 2) + 'm';
    
    const byLevel = document.getElementById('stats-by-level');
    if (byLevel) {
        byLevel.innerHTML = '';
        Object.keys(niveis).forEach(key => {
            const stats = document.createElement('div');
            stats.className = 'level-stats';
            stats.innerHTML = `
                <strong>${niveis[key].nome}</strong>
                <div class="level-grid">
                    <div>Rodadas: ${progresso.rodadas[key] || 0}</div>
                    <div>Melhor: ${progresso.melhorWpm[key] || 0} WPM</div>
                </div>
            `;
            byLevel.appendChild(stats);
        });
    }
    
    const history = document.getElementById('recent-history');
    if (history) {
        history.innerHTML = '';
        progresso.historico.slice(-10).reverse().forEach(item => {
            const row = document.createElement('div');
            row.className = 'history-row';
            row.innerHTML = `
                <div class="history-title"><strong>${item.nivel}</strong> - ${item.data}</div>
                <div class="history-meta">${item.wpm} WPM • ${item.precisao}% • ${item.tempo}s</div>
            `;
            history.appendChild(row);
        });
    }
}

// exportar stats
const exportBtn = document.getElementById('export-stats');
if (exportBtn) {
    exportBtn.addEventListener('click', () => {
        const csv = ['Data,Nível,WPM,Precisão,Tempo'];
        progresso.historico.forEach(item => {
            csv.push(`${item.data},${item.nivel},${item.wpm},${item.precisao}%,${item.tempo}s`);
        });
        const blob = new Blob([csv.join('\n')], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'runcross-stats.csv';
        a.click();
    });
}

// menus laterais
const painelIds = ['stats-panel', 'achievements-panel', 'training-panel', 'customize-panel'];
const menuBtnIds = ['stats-menu-btn', 'achievements-menu-btn', 'training-menu-btn', 'customize-menu-btn'];

menuBtnIds.forEach((btnId, index) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener('click', () => {
        const painelId = painelIds[index];
        const painel = document.getElementById(painelId);
        if (!painel) return;
        if (painel.style.display === 'none') {
            painelIds.forEach(id => document.getElementById(id).style.display = 'none');
            painel.style.display = 'block';
            if (painelId === 'stats-panel') atualizarStatsPanel();
            if (painelId === 'achievements-panel') atualizarAchievementsPanel();
        } else {
            painel.style.display = 'none';
        }
    });
});

// fechar painéis
document.querySelectorAll('.close-panel').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.side-panel').style.display = 'none';
    });
});

// fechar ao clicar fora
document.addEventListener('click', (e) => {
    if (!e.target.closest('.side-panel') && !e.target.closest('[id$="-menu-btn"]')) {
        painelIds.forEach(id => {
            const p = document.getElementById(id);
            if (p) p.style.display = 'none';
        });
    }
});
