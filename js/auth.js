// ===== FIREBASE AUTHENTICATION CONFIG =====
// IMPORTANTE: Substitua essas credenciais pelas do seu projeto Firebase
 const firebaseConfig = {
    apiKey: "AIzaSyDb3661W76aR-Tyo7uyanKgYHkWdphsGjA",
    authDomain: "runcross-game.firebaseapp.com",
    projectId: "runcross-game",
    storageBucket: "runcross-game.firebasestorage.app",
    messagingSenderId: "110890017544",
    appId: "1:110890017544:web:b75485043150be8dbd02bd",
    measurementId: "G-7754V29FF0"
  };

// ===== SISTEMA DE AUTENTICAÇÃO =====
class AuthenticationManager {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.modalElement = null;
        this.initializeFirebase();
    }

    // Inicializar Firebase
    initializeFirebase() {
        // Verificar se Firebase já foi inicializado
        if (!window.firebase) {
            console.error('Firebase SDK não foi carregado. Adicione <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js"></script> no HTML');
            return;
        }

        try {
            // Inicializar Firebase
            if (!firebase.apps.length) {
                firebase.initializeApp(firebaseConfig);
                console.log('Firebase inicializado com sucesso');
            }

            // Verificar estado de autenticação
            firebase.auth().onAuthStateChanged((user) => {
                this.handleAuthStateChange(user);
            });
        } catch (error) {
            console.error('Erro ao inicializar Firebase:', error);
        }
    }

    // Lidar com mudanças no estado de autenticação
    handleAuthStateChange(user) {
        if (user) {
            this.currentUser = {
                uid: user.uid,
                email: user.email,
                name: user.displayName || 'Usuário',
                photo: user.photoURL,
                emailVerified: user.emailVerified
            };
            this.isAuthenticated = true;
            this.hideAuthModal();
            this.saveUserToLocalStorage();
            console.log('Usuário autenticado:', this.currentUser);
            this.updateUIAfterLogin();
        } else {
            this.currentUser = null;
            this.isAuthenticated = false;
            this.showAuthModal();
            localStorage.removeItem('runcross_user');
        }
    }

    // Mostrar Modal de Autenticação
    showAuthModal() {
        if (!this.modalElement) {
            this.createAuthModal();
        }
        const overlay = document.getElementById('auth-modal-overlay');
        if (overlay) {
            overlay.style.display = 'flex';
        }
    }

    // Ocultar Modal de Autenticação
    hideAuthModal() {
        const overlay = document.getElementById('auth-modal-overlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    }

    // Criar o Modal HTML
    createAuthModal() {
        const overlay = document.createElement('div');
        overlay.id = 'auth-modal-overlay';
        overlay.className = 'auth-modal-overlay';
        overlay.innerHTML = `
            <div class="auth-modal">
                <div class="auth-modal-header">
                    <div class="auth-modal-logo">⌨️</div>
                    <h2>Bem-vindo ao Runcross</h2>
                    <p>Faça login para acessar todos os recursos e salvar seu progresso</p>
                </div>

                <div id="auth-message"></div>

                <!-- Login com Google -->
                <button class="auth-btn-google" id="google-login-btn">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#EA4335" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#4285F4" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continuar com Google
                </button>

                <div class="auth-divider">
                    <div class="auth-divider-line"></div>
                    <span class="auth-divider-text">ou</span>
                    <div class="auth-divider-line"></div>
                </div>

                <!-- Formulário de Email/Senha -->
                <form class="auth-form" id="auth-form">
                    <div class="form-group">
                        <label for="auth-email">E-mail</label>
                        <input type="email" id="auth-email" placeholder="seu@email.com" required>
                    </div>
                    <div class="form-group">
                        <label for="auth-password">Senha</label>
                        <input type="password" id="auth-password" placeholder="Sua senha segura" required>
                    </div>
                    <button type="submit" class="auth-btn-submit" id="auth-submit-btn">Entrar</button>
                </form>

                <div class="auth-toggle">
                    Não tem conta? <a id="toggle-signup">Criar conta</a>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);
        this.modalElement = overlay;
        this.attachEventListeners();
    }

    // Anexar listeners de eventos
    attachEventListeners() {
        // Google Login
        const googleBtn = document.getElementById('google-login-btn');
        if (googleBtn) {
            googleBtn.addEventListener('click', () => this.signInWithGoogle());
        }

        // Form submission
        const authForm = document.getElementById('auth-form');
        if (authForm) {
            authForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Toggle signup
        const toggleSignup = document.getElementById('toggle-signup');
        if (toggleSignup) {
            toggleSignup.addEventListener('click', () => this.toggleSignupMode());
        }
    }

    // Login com Google
    async signInWithGoogle() {
        try {
            const btn = document.getElementById('google-login-btn');
            btn.disabled = true;
            btn.classList.add('auth-loading');

            const provider = new firebase.auth.GoogleAuthProvider();
            provider.addScope('profile');
            provider.addScope('email');

            await firebase.auth().signInWithPopup(provider);
            this.showMessage('Login realizado com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao fazer login com Google:', error);
            this.showMessage(`Erro: ${error.message}`, 'error');
            const btn = document.getElementById('google-login-btn');
            if (btn) {
                btn.disabled = false;
                btn.classList.remove('auth-loading');
            }
        }
    }

    // Submeter formulário de autenticação
    async handleFormSubmit(e) {
        e.preventDefault();
        const email = document.getElementById('auth-email').value;
        const password = document.getElementById('auth-password').value;
        const submitBtn = document.getElementById('auth-submit-btn');

        try {
            submitBtn.disabled = true;
            submitBtn.classList.add('auth-loading');

            const isSignup = submitBtn.textContent.includes('Criar');

            if (isSignup) {
                // Criar nova conta
                await firebase.auth().createUserWithEmailAndPassword(email, password);
                this.showMessage('Conta criada com sucesso!', 'success');
            } else {
                // Login com email e senha
                await firebase.auth().signInWithEmailAndPassword(email, password);
                this.showMessage('Login realizado com sucesso!', 'success');
            }
        } catch (error) {
            console.error('Erro de autenticação:', error);
            this.handleAuthError(error);
        } finally {
            submitBtn.disabled = false;
            submitBtn.classList.remove('auth-loading');
        }
    }

    // Alternar modo signup/login
    toggleSignupMode() {
        const form = document.getElementById('auth-form');
        const submitBtn = document.getElementById('auth-submit-btn');
        const toggleLink = document.getElementById('toggle-signup');
        const header = document.querySelector('.auth-modal-header p');

        if (submitBtn.textContent.includes('Entrar')) {
            // Mudar para signup
            submitBtn.textContent = '✓ Criar conta';
            header.textContent = 'Crie sua conta e comece a treinar';
            toggleLink.textContent = 'Já tem conta? Fazer login';
        } else {
            // Mudar para login
            submitBtn.textContent = '→ Entrar';
            header.textContent = 'Faça login para acessar todos os recursos e salvar seu progresso';
            toggleLink.textContent = 'Criar conta';
        }
    }

    // Lidar com erros de autenticação
    handleAuthError(error) {
        let message = 'Erro desconhecido. Tente novamente.';

        switch (error.code) {
            case 'auth/email-already-in-use':
                message = 'Este e-mail já está registrado. Tente fazer login.';
                break;
            case 'auth/invalid-email':
                message = 'E-mail inválido. Verifique e tente novamente.';
                break;
            case 'auth/weak-password':
                message = 'Senha fraca. Use pelo menos 6 caracteres.';
                break;
            case 'auth/user-not-found':
                message = 'Usuário não encontrado. Crie uma nova conta.';
                break;
            case 'auth/wrong-password':
                message = 'Senha incorreta. Tente novamente.';
                break;
            case 'auth/too-many-requests':
                message = 'Muitas tentativas. Tente novamente mais tarde.';
                break;
            case 'auth/popup-closed-by-user':
                message = 'Você fechou a janela de login. Tente novamente.';
                break;
        }

        this.showMessage(message, 'error');
    }

    // Mostrar mensagem de erro/sucesso
    showMessage(message, type = 'error') {
        const messageDiv = document.getElementById('auth-message');
        if (messageDiv) {
            messageDiv.innerHTML = `<div class="auth-${type}">${message}</div>`;
            setTimeout(() => {
                messageDiv.innerHTML = '';
            }, 5000);
        }
    }

    // Fazer logout
    async logout() {
        try {
            await firebase.auth().signOut();
            localStorage.removeItem('runcross_user');
            this.currentUser = null;
            this.isAuthenticated = false;
        } catch (error) {
            console.error('Erro ao fazer logout:', error);
        }
    }

    // Salvar dados do usuário no localStorage
    saveUserToLocalStorage() {
        if (this.currentUser) {
            localStorage.setItem('runcross_user', JSON.stringify(this.currentUser));
        }
    }

    // Restaurar usuário do localStorage
    restoreUserFromLocalStorage() {
        const saved = localStorage.getItem('runcross_user');
        if (saved) {
            this.currentUser = JSON.parse(saved);
            this.isAuthenticated = true;
        }
    }

    // Atualizar UI após login
    updateUIAfterLogin() {
        // Atualizar header com nome do usuário
        const header = document.querySelector('.header-inner');
        if (header && this.currentUser) {
            let userMenu = document.getElementById('user-menu');
            if (!userMenu) {
                userMenu = document.createElement('div');
                userMenu.id = 'user-menu';
                userMenu.style.cssText = `
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-right: 20px;
                `;
                const headerActions = header.querySelector('.header-actions');
                if (headerActions) {
                    headerActions.parentNode.insertBefore(userMenu, headerActions);
                }
            }

            userMenu.innerHTML = `
                <div style="display: flex; align-items: center; gap: 12px;">
                    ${this.currentUser.photo ? 
                        `<img src="${this.currentUser.photo}" alt="${this.currentUser.name}" style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid #0a46dd;">` 
                        : 
                        `<div style="width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, #0a46dd, #0834a8); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 14px;">${this.currentUser.name.charAt(0).toUpperCase()}</div>`
                    }
                    <span style="color: white; font-size: 14px; font-weight: 600;">${this.currentUser.name}</span>
                    <button id="logout-btn" class="nav-btn" style="margin-left: 8px;">🚪 Sair</button>
                </div>
            `;

            const logoutBtn = document.getElementById('logout-btn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', () => {
                    if (confirm('Deseja sair?')) {
                        this.logout();
                    }
                });
            }
        }
    }

    // Obter token do usuário atual
    async getCurrentUserToken() {
        if (this.currentUser) {
            return await firebase.auth().currentUser.getIdToken();
        }
        return null;
    }
}

// ===== INICIALIZAR AUTENTICAÇÃO QUANDO O DOCUMENTO CARREGAR =====
document.addEventListener('DOMContentLoaded', () => {
    window.authManager = new AuthenticationManager();
    // Tentar restaurar usuário do localStorage
    window.authManager.restoreUserFromLocalStorage();
});

// ===== FUNÇÕES AUXILIARES GLOBAIS =====
function getCurrentUser() {
    return window.authManager?.currentUser;
}

function isUserAuthenticated() {
    return window.authManager?.isAuthenticated || false;
}

function logoutUser() {
    if (window.authManager) {
        window.authManager.logout();
    }
}
