const API_URL = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', () => {
    carregarCursosDestaque();
});

function carregarCursosDestaque() {
    const listaDestaques = document.getElementById('lista-destaques');
    if (!listaDestaques) return;

    fetch(`${API_URL}/cursos`)
        .then(res => {
            if (!res.ok) throw new Error('Erro na resposta da rede.');
            return res.json();
        })
        .then(cursos => {
            listaDestaques.innerHTML = '';
            
            // Exibe apenas os 3 primeiros cursos como destaque na Home
            const destaques = cursos.slice(0, 3);

            if (destaques.length === 0) {
                listaDestaques.innerHTML = '<p class="text-muted text-center">Nenhum curso em destaque disponível no momento.</p>';
                return;
            }

            destaques.forEach(curso => {
                const precoFormatado = curso.preco ? parseFloat(curso.preco).toFixed(2) : '0.00';
                const containerCard = document.createElement('div');
                containerCard.className = 'col-md-4';
                
                // IMPORTANTE: Como estamos no index.html (raiz), o link aponta para pages/curso-detalhe.html
                containerCard.innerHTML = `
                    <div class="card h-100 shadow-sm border-0">
                        <div class="card-body p-4 d-flex flex-column">
                            <span class="badge bg-primary mb-2 align-self-start">${curso.categoria || 'Tech'}</span>
                            <h5 class="card-title fw-bold">${curso.nome}</h5>
                            <p class="card-text text-muted small flex-grow-1">${curso.descricao || 'Especialização completa de alta demanda.'}</p>
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <span class="fw-bold text-success">R$ ${precoFormatado}</span>
                                <a href="pages/curso-detalhe.html?id=${curso.id}" class="btn btn-primary btn-sm px-3 fw-bold">Conhecer</a>
                            </div>
                        </div>
                    </div>
                `;
                listaDestaques.appendChild(containerCard);
            });
        })
        .catch(err => {
            console.error('Erro ao carregar destaques:', err);
            listaDestaques.innerHTML = `
                <div class="col-12 text-center text-danger small">
                    <i class="fa-solid fa-triangle-exclamation me-1"></i> Não foi possível carregar os destaques da API.
                </div>
            `;
        });
}