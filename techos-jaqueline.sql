USE techos_db;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  perfil VARCHAR(50) DEFAULT 'ADMIN',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO usuarios (nome, email, senha, perfil) VALUES
  ('Jaqueline Admin', 'jaqueline@techos.com', '123456', 'ADMIN'),
  ('Técnico TechOS', 'tecnico@techos.com', 'techos123', 'TECNICO');

SELECT id, nome, email, perfil FROM usuarios;