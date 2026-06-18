CREATE DATABASE IF NOT EXISTS escola_informatica;
USE escola_informatica;

-- 1. TABELA DE CURSOS
CREATE TABLE IF NOT EXISTS CURSOS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT NOT NULL,
    carga_horaria VARCHAR(10) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    nivel VARCHAR(50) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    imagem VARCHAR(255) NOT NULL,
    ativo TINYINT(1) DEFAULT 1
);

-- 2. TABELA DE ALUNOS
CREATE TABLE IF NOT EXISTS ALUNOS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    telefone VARCHAR(15) NOT NULL,
    senha_hash VARCHAR(255) NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. TABELA DE MATRICULAS
CREATE TABLE IF NOT EXISTS MATRICULAS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    aluno_id INT NOT NULL,
    curso_id INT NOT NULL,
    data_matricula TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) DEFAULT 'Pendente',
    valor_pago DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (aluno_id) REFERENCES ALUNOS(id) ON DELETE CASCADE,
    FOREIGN KEY (curso_id) REFERENCES CURSOS(id) ON DELETE CASCADE
);

-- 4. TABELA DE CONTATOS
CREATE TABLE IF NOT EXISTS CONTATOS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    mensagem TEXT NOT NULL,
    data_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    lido TINYINT(1) DEFAULT 0
);

-- 5. TABELA DE ADMINS
CREATE TABLE IF NOT EXISTS ADMINS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    perfil VARCHAR(50) DEFAULT 'Moderador'
);

-- Carga inicial de dados (Seed) - 6 Cursos Obrigatórios
INSERT INTO CURSOS (nome, descricao, carga_horaria, preco, nivel, categoria, imagem, ativo) VALUES
('PHP com MySQL', 'Aprenda a criar aplicações dinâmicas no back-end com a linguagem mais famosa da web.', '60h', 199.90, 'Intermediário', 'Back-end', 'php.jpg', 1),
('Vue.js', 'Domine o framework javascript progressivo e crie interfaces SPA reativas.', '40h', 149.90, 'Intermediário', 'Front-end', 'vue.jpg', 1),
('React', 'Crie interfaces de usuário modulares e componentizadas com a biblioteca do Facebook.', '50h', 179.90, 'Intermediário', 'Front-end', 'react.jpg', 1),
('Angular', 'Construa aplicações web robustas e de nível empresarial com o framework do Google.', '60h', 219.90, 'Avançado', 'Front-end', 'angular.jpg', 1),
('Blazor (.NET)', 'Desenvolva aplicações web interativas no lado do cliente utilizando C# em vez de JavaScript.', '50h', 249.90, 'Avançado', 'Full-stack', 'blazor.jpg', 1),
('HTML, CSS & JS (base)', 'A base indispensável para qualquer desenvolvedor web. Do zero ao primeiro site responsivo.', '40h', 99.90, 'Iniciante', 'Front-end', 'base.jpg', 1);

-- Inserir um Administrador Padrão para testes (Senha: admin123)
-- Nota: Em produção usar password_hash, aqui está simplificado para fins de desenvolvimento inicial
INSERT INTO ADMINS (nome, email, senha_hash, perfil) VALUES
('Administrador', 'admin@escola.com', '$2y$10$7R9f6B1Gv6Xw/w6Sg7bLSe8u6PZc5g4v3B2A1M5O6r7Ty8Ui9OoP.', 'Administrador');