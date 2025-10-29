document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('.login-form');

    loginForm.addEventListener('submit', function(event) {
        // Previne o envio padrão do formulário
        event.preventDefault();

        // Obtém os valores dos campos
        const usuario = document.getElementById('usuario').value.trim();
        const senha = document.getElementById('senha').value.trim();
        
        // Exemplo de Validação Simples
        if (usuario === '' || senha === '') {
            alert('Por favor, preencha todos os campos de login.');
            return;
        }

        if (senha.length < 6) {
            alert('A senha deve ter pelo menos 6 caracteres.');
            return;
        }

        // Se a validação passar:
        // alert('Login bem-sucedido! Redirecionando...');
        
        // **Neste ponto, você faria a chamada para a API ou servidor para autenticação**
        
        // Exemplo de Redirecionamento (descomente quando estiver pronto)
        // window.location.href = 'pagina_inicial.html'; 
    });
});