document.addEventListener('DOMContentLoaded', () => {
    // Exemplo de JS para um botão de menu (não implementado no HTML, mas útil para mobile)
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Remove a classe 'active' de todos os itens
            menuItems.forEach(i => i.classList.remove('active'));
            // Adiciona a classe 'active' ao item clicado
            this.classList.add('active');
            
            // Aqui você pode adicionar lógica para carregar o conteúdo da seção
            // (Isso exigiria um framework ou requisições AJAX)
            
            console.log(`Navegando para: ${this.textContent.trim()}`);
        });
    });

    // Você também pode adicionar lógica para mostrar/ocultar a sidebar em telas pequenas
});