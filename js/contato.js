document.addEventListener('DOMContentLoaded', () => {
    const formContato = document.getElementById('form-contato');
    
    if (formContato) {
        formContato.addEventListener('submit', (e) => {
            e.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const assunto = document.getElementById('assunto').value;
            const mensagem = document.getElementById('mensagem').value.trim();

            if (!nome || !email || !assunto || !mensagem) {
                alert('Por favor, preencha todos os campos do formulário antes de enviar.');
                return;
            }

            // Simulando o envio da mensagem
            console.log('Mensagem de contato recebida:', { nome, email, assunto, mensagem });
            
            alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi recebida e responderemos em breve.`);
            formContato.reset();
        });
    }
});