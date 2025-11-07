document.addEventListener('DOMContentLoaded', () => {
   
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

  
    function applyTheme(isLight) {
        if (isLight) {
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
            themeToggle.querySelector('i').className = 'fas fa-sun'; 
        } else {
            body.classList.remove('light-mode');
            localStorage.setItem('theme', 'dark');
            themeToggle.querySelector('i').className = 'fas fa-moon'; 
        }
    }

    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme === 'light');

    themeToggle.addEventListener('click', () => {
        const isLight = body.classList.contains('light-mode');
        applyTheme(!isLight);
    });

    const modal = document.getElementById("meuModal");
    const fecharBtn = document.getElementById("fechar-btn");
    const span = document.querySelector(".fechar-modal");
    const modalMensagem = document.getElementById("modal-mensagem");
    const formContato = document.getElementById('form-contato');

    function showModal(message) {
        modalMensagem.textContent = message;
        modal.style.display = "block";
    }

    span.onclick = function() {
        modal.style.display = "none";
    }

    fecharBtn.onclick = function() {
        modal.style.display = "none";
    }

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    }

  
    if (typeof jQuery !== 'undefined' && typeof $.fn.mask !== 'undefined') {
        $('#telefone').mask('(00) 00000-0000');
    } else {
        console.warn('jQuery Mask Plugin não carregado. A máscara de telefone não será aplicada.');
    }

  
    formContato.addEventListener('submit', function(e) {
        e.preventDefault();

  
        const nome = document.getElementById('nome').value.trim();
        const telefone = document.getElementById('telefone').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        if (nome === '' || telefone === '' || email === '' || mensagem === '') {
            showModal("Por favor, preencha todos os campos do formulário.");
            return;
        }

   
        console.log('Dados a serem enviados:', { nome, telefone, email, mensagem });


        showModal("Mensagem enviada com sucesso! Em breve, Luca entrará em contato.");

        formContato.reset();
    });

 
});