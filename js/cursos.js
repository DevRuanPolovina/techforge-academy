const API_URL = 'http://localhost:3000';
let todosOsCursos = [];

document.addEventListener('DOMContentLoaded', () => {
    buscarCursosDaAPI();
    configurarEventosDeFiltro();
});

function buscarCursosDaAPI() {
    const gridCursos = document.getElementById('grid-cursos');

    fetch(`${API_URL}/cursos`)
        .then(response => {
            if (!response.ok) throw new Error('Erro ao buscar dados do servidor.');
            return response.json();
        })
        .then(cursos => {
            todosOsCursos = Array.isArray(cursos) ? cursos : [];
            renderizarCursos(todosOsCursos);
        })
        .catch(error => {
            console.error('Erro ao conectar com a API:', error);
            if (gridCursos) {
                gridCursos.innerHTML = `
                    <div class="alert alert-danger text-center w-100" role="alert">
                        <h5><i class="fa-solid fa-triangle-exclamation me-2"></i>Erro de Conexão</h5>
                        Não foi possível carregar os cursos. Certifique-se de que o backend está ativo executando <strong>node server.js</strong> no terminal.
                    </div>
                `;
            }
        });
}

function renderizarCursos(listaDeCursos) {
    const gridCursos = document.getElementById('grid-cursos');
    if (!gridCursos) return;
    
    gridCursos.innerHTML = '';

    if (listaDeCursos.length === 0) {
        gridCursos.innerHTML = `
            <div class="text-center py-5 w-100">
                <i class="fa-solid fa-magnifying-glass text-muted mb-2" style="font-size: 3rem;"></i>
                <p class="text-muted">Nenhum curso corresponde aos filtros selecionados.</p>
            </div>
        `;
        return;
    }

    listaDeCursos.forEach(curso => {
        const precoFormatado = curso.preco ? parseFloat(curso.preco).toFixed(2) : '0.00';
        const cardHTML = `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100 shadow-sm border-0 bg-white">
                    <div class="card-body d-flex flex-column p-4">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="badge bg-primary px-2.5 py-1.5 fs-7">${curso.categoria || 'Geral'}</span>
                            <span class="badge bg-secondary px-2.5 py-1.5 fs-7">${curso.nivel || 'Todos'}</span>
                        </div>
                        <h5 class="card-title fw-bold mb-2">${curso.nome}</h5>
                        <p class="card-text text-muted flex-grow-1 small">${curso.descricao || 'Sem descrição disponível.'}</p>
                        <hr class="text-muted opacity-25My">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="small text-secondary"><i class="fa-regular fa-clock text-primary me-1"></i>${curso.carga_horaria || '40h'}</span>
                            <span class="fs-5 fw-bold text-success">R$ ${precoFormatado}</span>
                        </div>
                        <div class="row g-2 mt-auto">
                            <div class="col-6">
                                <a href="curso-detalhe.html?id=${curso.id}" class="btn btn-outline-primary btn-sm w-100 fw-bold">Detalhes</a>
                            </div>
                            <div class="col-6">
                                <button onclick="adicionarAoCarrinho(${curso.id}, '${curso.nome}', ${curso.preco || 0})" class="btn btn-success btn-sm w-100 fw-bold">
                                    Comprar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        gridCursos.innerHTML += cardHTML;
    });
}

function configurarEventosDeFiltro() {
    const buscaTexto = document.getElementById('buscaTexto');
    const filtroNivel = document.getElementById('filtroNivel');
    const filtroCategoria = document.getElementById('filtroCategoria');

    if (!buscaTexto || !filtroNivel || !filtroCategoria) return;

    const aplicarFiltros = () => {
        const texto = buscaTexto.value.toLowerCase();
        const nivel = filtroNivel.value;
        const categoria = filtroCategoria.value;

        const cursosFiltrados = todosOsCursos.filter(curso => {
            const nomeCurso = (curso.nome || '').toLowerCase();
            const descCurso = (curso.descricao || '').toLowerCase();
            
            const bateTexto = nomeCurso.includes(texto) || descCurso.includes(texto);
            const bateNivel = nivel === '' || curso.nivel === nivel;
            const bateCategoria = categoria === '' || curso.categoria === categoria;

            return bateTexto && bateNivel && bateCategoria;
        });

        renderizarCursos(cursosFiltrados);
    };

    buscaTexto.addEventListener('input', aplicarFiltros);
    filtroNivel.addEventListener('change', aplicarFiltros);
    filtroCategoria.addEventListener('change', aplicarFiltros);
}

function adicionarAoCarrinho(id, nome, preco) {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    if (carrinho.some(item => item.id === id)) {
        alert('Este curso já está no seu carrinho!');
        return;
    }
    carrinho.push({ id, nome, preco });
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    alert(`${nome} foi adicionado ao seu carrinho com sucesso!`);
}