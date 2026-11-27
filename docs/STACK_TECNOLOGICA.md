# Matriz Comparativa de Stack Tecnológica — TechOS

## Stack Adotada
- **Backend / API:** Node.js + Express (JavaScript)
- **Banco de Dados Relacional:** MySQL (via XAMPP / porta `3306`)
- **Frontend:** HTML5, CSS3 e JavaScript puro (`fetch` API)
- **Autenticação e Segurança:** JWT (`jsonwebtoken`) + hash de senhas (`bcrypt`)
- **Controle de Versão e Gestão:** Git, GitHub, GitHub Projects (Kanban), Milestones e Labels

## Matriz Comparativa de Alternativas

| Camada | Stack Escolhida | Alternativa Avaliada | Vantagem da Escolha para o TechOS |
| :--- | :--- | :--- | :--- |
| **Backend** | Node.js + Express | PHP / Java Spring | Linguagem unificada com o frontend (JavaScript), setup rápido e ótima produtividade para API REST. |
| **Banco de Dados** | MySQL | SQLite / PostgreSQL | Suporte relacional completo para chaves estrangeiras, relatórios e integração direta com o ambiente XAMPP. |
| **Frontend** | HTML5 + CSS3 + JS | React / Angular | Simplicidade, ausência de sobrecarga de build inicial e controle direto sobre requisições e respostas HTTP. |
| **Autenticação** | JWT + bcrypt | Sessão em memória | Escalabilidade para API REST stateless, expiração configurável (8h) e proteção segura de credenciais. |

## Justificativa da Decisão
A combinação de **Node.js + Express + MySQL** atende aos requisitos funcionais e não funcionais (`ISO 25010`) do **TechOS**, mantendo simplicidade de manutenção, clareza na arquitetura em camadas/MVC e compatibilidade com o fluxo de trabalho local e no GitHub.