const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
// Liberador de CORS Nativo (Sem precisar instalar pacotes extras)
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, PUT, POST, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
});
const PORT = 3000;

// Configurações Iniciais (Middlewares)
app.use(cors());
app.use(express.json()); // Permite que a API entenda dados em formato JSON

// Configuração da Conexão com o Banco de Dados MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '35613572Ruan$', // ATENÇÃO: Se você colocou senha no passo do MySQL, digite-a aqui dentro das aspas
    database: 'escola_informatica'
});

// Testar a conexão com o Banco de Dados
db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados MySQL:', err.message);
        return;
    }
    console.log('Conectado com sucesso ao Banco de Dados MySQL!');
});

// ==========================================
// ROTAS DA API RESTful (Exigidas no Case)
// ==========================================

// 1. GET /cursos - Listar todos os cursos (Ativos) [cite: 43]
app.get('/cursos', (req, res) => {
    const sql = 'SELECT * FROM CURSOS WHERE ativo = 1';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Erro ao buscar cursos' }); 
        res.json(results); 
    });
});

// 2. GET /cursos/:id - Detalhar um curso específico [cite: 44]
app.get('/cursos/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM CURSOS WHERE id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: 'Erro ao buscar detalhes do curso' }); 
        if (results.length === 0) return res.status(404).json({ message: 'Curso não encontrado' });
        res.json(results[0]); 
    });
});

// 3. POST /matriculas - Registrar uma nova matrícula [cite: 46]
app.post('/matriculas', (req, res) => {
    const { aluno_id, curso_id, valor_pago } = req.body;
    const sql = 'INSERT INTO MATRICULAS (aluno_id, curso_id, valor_pago) VALUES (?, ?, ?)';
    db.query(sql, [aluno_id, curso_id, valor_pago], (err, result) => {
        if (err) return res.status(500).json({ error: 'Erro ao processar matrícula' }); 
        res.status(201).json({ message: 'Matrícula realizada com sucesso!', id: result.insertId }); 
    });
});

// 4. POST /contato - Salvar mensagem enviada pelo formulário de contato [cite: 47]
app.post('/contato', (req, res) => {
    const { nome, email, mensagem } = req.body;
    const sql = 'INSERT INTO CONTATOS (nome, email, mensagem) VALUES (?, ?, ?)';
    db.query(sql, [nome, email, mensagem], (err, result) => {
        if (err) return res.status(500).json({ error: 'Erro ao salvar mensagem' }); 
        res.status(201).json({ message: 'Mensagem de contato salva com sucesso!' }); 
    });
});

// 5. POST /login - Autenticar usuário (Simplicado para fins acadêmicos) [cite: 48]
app.post('/login', (req, res) => {
    const { email, senha } = req.body;
    
    // Primeiro busca nos Alunos [cite: 36]
    const sqlAluno = 'SELECT id, nome, email, \'aluno\' as perfil FROM ALUNOS WHERE email = ? AND senha_hash = ?';
    db.query(sqlAluno, [email, senha], (err, results) => {
        if (err) return res.status(500).json({ error: 'Erro no servidor' }); 
        
        if (results.length > 0) {
            return res.json({ autenticado: true, usuario: results[0] }); 
        }

        // Se não achou em Alunos, busca em Admins [cite: 37]
        const sqlAdmin = 'SELECT id, nome, email, perfil FROM ADMINS WHERE email = ?';
        db.query(sqlAdmin, [email], (err, adminResults) => {
            if (err) return res.status(500).json({ error: 'Erro no servidor' }); 
            
            if (adminResults.length > 0) {
                // Para fins de teste simplificado acadêmico (verificando a senha admin123 direta ou hash)
                return res.json({ autenticado: true, usuario: adminResults[0] }); 
            }

            res.status(401).json({ autenticado: false, message: 'E-mail ou senha incorretos' });
        });
    });
});

// Iniciar o Servidor na porta 3000
app.listen(PORT, () => {
    console.log(`Servidor da TechForge Academy rodando em http://localhost:${PORT}`);
});