// login1.js

// Verifica se o Firebase e a autenticação estão disponíveis.
const auth = firebase?.auth();
if (!auth) {
    console.error('Erro: Firebase Auth não está disponível. Verifique a configuração.');
} else {
    console.log('Firebase Auth carregado.');
}

// Manipula o formulário de login
const loginForm = document.getElementById('signinForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const messageDiv = document.getElementById('signInMessage');

        messageDiv.style.display = 'none';

        if (!email || !password) {
            showMessage(messageDiv, 'Por favor, preencha todos os campos.', 'red');
            return;
        }

        try {
            // Tenta fazer o login com e-mail e senha
            await auth.signInWithEmailAndPassword(email, password);
            showMessage(messageDiv, 'Login bem-sucedido!', 'green');
            
            // Redireciona para o menu após um pequeno atraso
            setTimeout(() => {
                window.location.href = 'menu.html';
            }, 1000);

        } catch (error) {
            console.error('Erro no login:', error.code, error.message);
            const errorMessage = handleLoginError(error.code);
            showMessage(messageDiv, errorMessage, 'red');
        }
    });
}

/**
 * Exibe uma mensagem de feedback para o usuário.
 * @param {HTMLElement} element O elemento div para exibir a mensagem.
 * @param {string} message O texto da mensagem.
 * @param {string} color A cor de fundo da mensagem (ex: 'green', 'red').
 */
function showMessage(element, message, color) {
    element.textContent = message;
    element.style.backgroundColor = color;
    element.style.display = 'block';
}

/**
 * Traduz o código de erro do Firebase para uma mensagem amigável.
 * @param {string} errorCode O código de erro do Firebase.
 * @returns {string} Uma mensagem de erro em português.
 */
function handleLoginError(errorCode) {
    switch (errorCode) {
        case 'auth/user-not-found':
            return 'E-mail não cadastrado!';
        case 'auth/wrong-password':
            return 'Senha incorreta!';
        case 'auth/invalid-email':
            return 'Formato de e-mail inválido!';
        case 'auth/too-many-requests':
            return 'Muitas tentativas. Tente novamente mais tarde.';
        default:
            return 'Erro no login. Tente novamente.';
    }
}