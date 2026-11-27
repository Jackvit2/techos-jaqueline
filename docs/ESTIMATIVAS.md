# Estimativas Técnicas e Planejamento de Sprints — TechOS

## Escala de Story Points (Fibonacci)
- **1–2 pts:** Cadastro simples / CRUD básico.
- **3–5 pts:** Tela com validações, regras de negócio e integração com API.
- **8 pts:** Autenticação JWT, criptografia de senhas e transações/validações SQL.
- **13 pts:** Módulo complexo que deve ser quebrado em partes menores.

## Dimensionamento das User Stories

| ID | User Story | Story Points | Sprint Alvo |
| :--- | :--- | :---: | :---: |
| **US01** | Autenticação e Login no Sistema (JWT + bcrypt) | 8 | Sprint 3 |
| **US02** | Cadastro e Gestão de Clientes | 2 | Sprint 2 / 3 |
| **US03** | Cadastro de Equipamentos por Cliente | 3 | Sprint 2 / 3 |
| **US04** | Abertura de Ordem de Serviço | 5 | Sprint 2 / 3 |
| **US05** | Atualização de Status e Diagnóstico da OS | 5 | Sprint 3 |
| **US06** | Consulta e Relatório de Ordens de Serviço | 3 | Sprint 3 / 4 |

## Justificativa Técnica para Histórias de 8+ Pontos
- **US01 (8 pontos):** Envolve hashing seguro de senha (`bcrypt`), emissão e validação de token **Bearer JWT** com expiração de 8 horas, middleware de proteção de rotas privadas e fluxo de login com tratamento de falhas (`401`/`400`) e redirecionamento para o Dashboard.

## Distribuição nas 4 Sprints
- **Sprint 1 (Encontros 01–10 — Concepção):** Arquitetura, RNFs (`ISO 25010`), Kanban, 6 User Stories, estimativas em Fibonacci, Milestones/Labels, Dev Charter, seleção de stack e `Release v1.0-concepcao`.
- **Sprint 2 (Encontros 11–20 — Estrutura POO/MVC):** Git avançado, `.env.example`, classes POO (`Usuario`, `Equipamento`, `OrdemServico`, `Tecnico`, `Atendente`), padrões Singleton e Factory, estrutura MVC e `Release v2.0-estrutura`.
- **Sprint 3 (Encontros 21–30 — Frontend, API REST e JWT):** Protótipo UI/UX, telas HTML5/CSS3 responsivas, componentes JS, rotas RESTful (`GET`, `POST`, `PUT`, `DELETE`), integração `fetch`, autenticação JWT (`US01`–`US05`), testes automatizados, CORS e `Release v3.0-integracao`.
- **Sprint 4 (Encontros 31–40 — MySQL, Qualidade e Deploy):** DER no MySQL Workbench, script `docs/schema.sql` no XAMPP (`3306`), consultas/relatórios (`US06`), validação final e `Release v4.0-final`.