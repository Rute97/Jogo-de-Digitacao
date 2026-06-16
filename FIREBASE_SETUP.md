# 🔐 Configuração de Autenticação Firebase - Runcross

## 📋 Índice
1. [Como obter as credenciais do Firebase](#como-obter-as-credenciais-do-firebase)
2. [Adicionar credenciais ao projeto](#adicionar-credenciais-ao-projeto)
3. [Ativar autenticação com Google](#ativar-autenticação-com-google)
4. [Testar a autenticação](#testar-a-autenticação)
5. [Segurança e melhores práticas](#segurança-e-melhores-práticas)

---

## Como obter as credenciais do Firebase

### Passo 1: Ir ao Console Firebase
1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Selecione seu projeto (ou crie um novo)
3. No menu esquerdo, clique em **⚙️ Configurações do Projeto**

### Passo 2: Copiar as credenciais
1. Vá para a aba **Seus apps** (ou **Geral**)
2. Procure a seção **Firebase SDK snippet**
3. Copie as informações no formato Config:

```javascript
{
  apiKey: "SUA_API_KEY",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
}
```

---

## Adicionar credenciais ao projeto

### Editar arquivo `js/auth.js`

Procure por esta seção no arquivo:

```javascript
// ===== FIREBASE AUTHENTICATION CONFIG =====
const firebaseConfig = {
    apiKey: "SUBSTITUA_POR_SEU_API_KEY",
    authDomain: "SUBSTITUA_POR_SEU_AUTH_DOMAIN",
    projectId: "SUBSTITUA_POR_SEU_PROJECT_ID",
    storageBucket: "SUBSTITUA_POR_SEU_STORAGE_BUCKET",
    messagingSenderId: "SUBSTITUA_POR_SEU_MESSAGING_SENDER_ID",
    appId: "SUBSTITUA_POR_SEU_APP_ID"
};
```

**Substitua cada valor pelas suas credenciais reais:**

```javascript
const firebaseConfig = {
    apiKey: "AIzaSyDxxxxxxxxxxxxxxxxxxxxxxx",
    authDomain: "meu-jogo.firebaseapp.com",
    projectId: "meu-jogo",
    storageBucket: "meu-jogo.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890"
};
```

---

## Ativar autenticação com Google

### No Console Firebase:

1. Vá para **Authentication** (Autenticação) no menu lateral
2. Clique em **Get started** (Começar)
3. Na aba **Sign-in method** (Método de login)
4. Clique em **Google** para expandir
5. Ative o switch **Enable** (Ativar)
6. Selecione um **Project support email** (e-mail de suporte)
7. Clique **Save** (Salvar)

### Adicionar origens autorizadas (importante!):

Se estiver testando localmente ou na web:

1. Ainda em **Google sign-in**, clique em **Web configuration**
2. Adicione suas URLs autorizadas:
   - Para desenvolvimento local: `http://localhost:3000`
   - Para produção: `https://seu-dominio.com`
3. Clique **Save**

---

## Testar a autenticação

### Teste Local:

1. Abra o arquivo `index.html` em um navegador
2. Você deverá ver o **modal de autenticação** profissional
3. Clique em **"Continuar com Google"** para fazer login
4. Após login bem-sucedido, você verá seu nome e foto no header

### Testes de Funcionalidades:

- ✅ Login com Google (popup)
- ✅ Criação de conta com email/senha
- ✅ Login com email/senha
- ✅ Logout
- ✅ Persistência de sessão (localStorage)
- ✅ Mensagens de erro apropriadas

---

## Segurança e Melhores Práticas

### ⚠️ Importante: Nunca commit suas credenciais!

Se estiver usando Git:

1. Crie um arquivo `.gitignore`:
```
# Credenciais sensíveis
js/auth-config.js
.env
.env.local
```

2. Considere usar variáveis de ambiente em produção:

```javascript
// Em vez de hardcoded
const firebaseConfig = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
    // ... resto das credenciais
};
```

### Regras de Firestore Security (se usar banco de dados):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Usuários só podem acessar seus próprios dados
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Stats públicos (apenas leitura)
    match /stats/{document=**} {
      allow read: if true;
      allow write: if request.auth.uid != null;
    }
  }
}
```

### Adicionar Regras de Autenticação:

No Firebase Console → **Authentication** → **Settings** → **User actions with sign-in**:
- Ativar **Email enumeration protection** (proteção contra enumeração de e-mails)

---

## 📊 Estrutura de dados do usuário

Após login bem-sucedido, o usuário é armazenado assim:

```javascript
{
  uid: "firebase_uid_único",
  email: "usuario@email.com",
  name: "Nome do Usuário",
  photo: "https://link-para-foto.jpg",
  emailVerified: false
}
```

Este dados é armazenado em `localStorage` como `runcross_user` para persistência.

---

## 🐛 Troubleshooting

| Problema | Solução |
|----------|---------|
| Modal de login não aparece | Verifique se o Firebase SDK está carregado (veja console do navegador) |
| Google login não funciona | Adicione seu domínio nas "Authorized domains" no Console Firebase |
| Usuário desconecta ao recarregar | Limpe localStorage ou force logout |
| "Popup blocked" error | Adicione exceção para popups do seu site no navegador |
| Credenciais não funcionam | Verifique se copiou corretamente de `firebaseConfig` |

---

## 📱 Próximas Integrações

Agora que você tem autenticação, pode:

1. **Sincronizar dados do usuário** com Firestore
2. **Salvar estatísticas** do jogo por usuário
3. **Criar leaderboards** globais
4. **Implementar social features** (amigos, compartilhamento)
5. **Backup automático** de progresso

---

**Precisa de ajuda?** Verifique a [documentação oficial do Firebase](https://firebase.google.com/docs/auth)
