# Requisitos Não Funcionais (RNF) — TechOS

- **RNF01 [Desempenho — Eficiência de Desempenho / ISO 25010]:** Endpoints da API devem responder em até **250ms** sob **50** requisições simultâneas.
- **RNF02 [Segurança — Confidencialidade / OWASP / ISO 25010]:** Senhas de usuários devem ser armazenadas com hash **bcrypt** (custo **>= 10**).
- **RNF03 [Segurança — Autenticidade e Confidencialidade / JWT / ISO 25010]:** Rotas privadas devem exigir token **Bearer JWT** com expiração de **8 horas**.
- **RNF04 [Usabilidade — Acessibilidade / WCAG 2.1 / ISO 25010]:** Interface web deve manter taxa de contraste mínima de **4.5:1** e navegação completa via teclado (`Tab` / `Enter`).
- **RNF05 [Confiabilidade — Disponibilidade / ISO 25010]:** O serviço da API e a conexão com o MySQL devem manter disponibilidade mínima de **99%** durante o horário de operação.
- **RNF06 [Confiabilidade — Integridade de Dados / ISO 25010]:** Operações de criação e atualização de Ordens de Serviço devem respeitar chaves estrangeiras e transações **ACID** no MySQL (porta **3306**).
- **RNF07 [Manutenibilidade — Modularidade e Testabilidade / ISO 25010]:** O código deve ser organizado em camadas **MVC / POO** com cobertura de testes automatizados de endpoints críticos em **100%** dos fluxos principais (login, criação e listagem de OS).
- **RNF08 [Portabilidade — Adaptabilidade / ISO 25010]:** As telas web devem adaptar-se sem barra de rolagem horizontal em resoluções de **375px** (mobile) até **1920px** (desktop).