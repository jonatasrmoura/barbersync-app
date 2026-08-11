# 💈 BarberSync | Elite Management Platform

![React v19](https://img.shields.io/badge/react-v19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Fastify v4](https://img.shields.io/badge/fastify-v4-000000?style=for-the-badge&logo=fastify&logoColor=white)
![Turborepo](https://img.shields.io/badge/turborepo-v2-FF0080?style=for-the-badge&logo=turborepo&logoColor=white)
![Prisma](https://img.shields.io/badge/prisma-v5-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

> **BarberSync** é um sistema completo e de alta performance de gestão, apresentação e agendamento online para redes de barbearia, desenvolvido pela **Vertex Software** como um protótipo comercial de alto nível.

Este projeto utiliza uma arquitetura **SaaS Multi-tenant lógica** baseada em um monorepo moderno e otimizado com `pnpm workspaces` e `Turborepo`.

---

## 🚀 Status do Projeto

> 🟢 **FASE 1 — Fundação do Monorepo Concluída**
>
> A estrutura inicial do monorepo, configurações unificadas de compilação estrita (TypeScript), linting corporativo (ESLint v9 Flat config) e formatação de código (Prettier) foram criadas e validadas com sucesso. Uma API mínima funcional em Fastify e um App mínimo em React + Vite estão prontos e integrados aos pacotes compartilhados.

---

## 💎 Diferenciais da Arquitetura

O BarberSync foi planejado para demonstrar excelência técnica corporativa sob os pilares da Vertex Software:

- **Contratos Compartilhados (End-to-End Type Safety):** Validação unificada via `Zod` no pacote `packages/contracts` compartilhado diretamente entre o Frontend (formulários) e o Backend (requests).
- **Isolamento de Dados Multi-Tenant:** Arquitetura lógica Single-Database com filtragem estrita no banco via coluna `organizationId`.
- **Estratégia Ágil de Testes:** Utilização do **Vitest** com suporte a SQLite em memória/arquivo para testes de integração extremamente rápidos no backend, mantendo PostgreSQL em produção.
- **Pipeline Otimizado (Turborepo):** Builds, lints e testes cacheados localmente para desempenho extremo no pipeline de CI/CD.

---

## 📂 Estrutura do Monorepo

```text
barber-sync/
├── apps/
│   ├── web/                         # Frontend React 19 + Vite + Tailwind CSS v4
│   │   ├── src/
│   │   │   ├── components/          # Componentes visuais portados e prontos para uso
│   │   │   ├── styles/              # globals.css (Tailwind v4 theme)
│   │   │   ├── main.tsx             # Bootstrap do React
│   │   │   └── App.tsx              # Página inicial da fundação
│   │   └── next-backup/             # Backup seguro do código original Next.js para migração
│   │
│   └── api/                         # Backend Fastify + Node.js + TypeScript
│       ├── src/
│       │   ├── app.ts               # Configuração do Fastify e rotas técnicas
│       │   ├── server.ts            # Inicialização física do servidor HTTP
│       │   └── app.test.ts          # Teste de integração do endpoint /health
│       └── vitest.config.ts
│
├── packages/
│   ├── contracts/                   # Zod schemas compartilhados entre apps/web e apps/api
│   │   └── src/index.ts             # Exportações das tipagens e contratos
│   │
│   ├── database/                    # Camada de persistência ORM (Prisma)
│   │   ├── prisma/schema.prisma     # Definição inicial do schema relacional
│   │   └── src/index.ts             # Export do PrismaClient inicializado
│   │
│   ├── eslint-config/               # Configuração compartilhada do ESLint v9 (Flat Config)
│   │   ├── base.js, react.js, node.js
│   │   └── index.js
│   │
│   └── tsconfig/                    # Configurações TypeScript estritas e centralizadas
│       ├── base.json, react-library.json, node.json
│       └── package.json
│
├── docker/
│   └── docker-compose.yml           # Banco de dados PostgreSQL de Desenvolvimento
│
├── package.json                     # Scripts root globais do monorepo
├── pnpm-workspace.yaml              # Definição dos workspaces do pnpm
├── turbo.json                       # Configuração de pipelines do Turborepo (build, test, lint, etc.)
└── tsconfig.json                    # TSConfig de referência raiz
```

---

## 🛠️ Tecnologias Principais (Tech Stack)

### Backend (apps/api)

- **Node.js** com **Fastify** para alto rendimento HTTP.
- **TypeScript** com tipagem estrita (Zero `any` / Zero `@ts-ignore`).
- **Prisma ORM** como motor de banco de dados relacional.
- **Vitest** para testes rápidos e unitários.
- **ESLint v9** e **Prettier** para qualidade de código.

### Frontend (apps/web)

- **React 19** com **Vite** para build ultra rápido.
- **Tailwind CSS v4** para estilização otimizada por GPU.
- **Lucide React** para ícones.
- **Vitest** para testes unitários.

### Pacotes Compartilhados (packages/*)

- **Zod** para schemas de contratos e validações unificadas de APIs.
- **Prisma Client** pré-gerado para conexão unificada.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos

- **Node.js** v20 ou superior.
- **pnpm** v10 ou superior (Gerenciador obrigatório do monorepo).
- **Docker** e **Docker Compose** instalados (para o PostgreSQL).

### Passos para Inicialização

1. **Instale as dependências e configure o monorepo:**

   ```bash
   pnpm install
   ```

2. **Crie seu arquivo de ambiente local:**
   Copie as variáveis do arquivo de template:

   ```bash
   cp .env.example .env
   ```

3. **Suba os serviços locais (PostgreSQL):**

   ```bash
   docker compose -f docker/docker-compose.yml up -d
   ```

4. **Gere os arquivos do Prisma Client:**

   ```bash
   pnpm --filter @barbersync/database prisma generate
   ```

5. **Inicie o servidor de desenvolvimento (Frontend + Backend):**
   ```bash
   pnpm dev
   ```
   - **Frontend (apps/web):** `http://localhost:5173`
   - **Backend (apps/api):** `http://localhost:3333`
   - **Endpoint de Saúde:** `GET http://localhost:3333/health`

---

## 💻 Comandos Úteis do Monorepo

Todos os comandos de automação podem ser executados diretamente do diretório raiz:

| Comando          | Descrição                                                                  |
| ---------------- | -------------------------------------------------------------------------- |
| `pnpm install`   | Instala todas as dependências do monorepo e configura workspaces           |
| `pnpm dev`       | Inicia os servidores de desenvolvimento do Frontend e Backend em paralelo  |
| `pnpm dev:web`   | Inicia apenas o servidor do Frontend (Vite)                                |
| `pnpm dev:api`   | Inicia apenas o servidor do Backend (Fastify)                              |
| `pnpm build`     | Compila todos os pacotes e gera os builds de produção (Turborepo)          |
| `pnpm lint`      | Roda o analisador estático de código ESLint em todo o monorepo             |
| `pnpm typecheck` | Executa a verificação estática de tipos do TypeScript em todos os arquivos |
| `pnpm test`      | Roda todas as suites de testes automatizados com o Vitest                  |
| `pnpm format`    | Formata automaticamente todo o código do monorepo usando Prettier          |

---

## 👤 Autor

Vertex Software — Desenvolvedores de Elite
"Sincronizando estilo, performance e tecnologia."
