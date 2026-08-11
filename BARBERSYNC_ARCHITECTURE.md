# BarberSync — Documento de Arquitetura e Planejamento (Fase 0)

Este documento estabelece o blueprint arquitetural completo para o desenvolvimento do **BarberSync**, um sistema de gestão, apresentação e agendamento online para barbearias, desenvolvido pela **Vertex Software** como um protótipo comercial de alto nível.

---

## 1. Visão Geral do Sistema e Objetivos Comerciais

O **BarberSync** foi concebido para atuar como uma plataforma premium para barbearias de alta performance. Além de ser uma Landing Page sofisticada para atração de clientes, o sistema oferece um painel operacional completo para barbeiros, gerentes e proprietários, resolvendo toda a jornada de agendamento, controle de serviços, pacotes promocionais, planos de assinatura, moderação de avaliações e vagas de emprego.

### Objetivos Principais:

1. **Demonstração de Excelência Comercial:** Funcionar como um portfólio "vivo" da Vertex Software para atrair novos clientes corporativos no segmento de beleza e estética.
2. **Qualidade Visual e UX Cinematográfica:** Utilização de microinterações, transições suaves via Framer Motion, efeitos de profundidade, glassmorphism e paleta de cores moderna (focada em tons escuros e dourado).
3. **Robustez de Engenharia:** Arquitetura limpa, separação rígida de conceitos, tipagem 100% estrita em TypeScript, contratos de validação compartilhados entre front e backend, e estratégia de Multi-tenancy desde a fundação.

---

## 2. Análise da Estrutura Atual e Estratégia de Migração

### 2.1. Estrutura Atual (Next.js)

Atualmente, o projeto é uma aplicação Next.js (App Router) monolítica no diretório raiz:

- **Tecnologias:** Next.js 16.2.4 (App Router), React 19, Tailwind CSS v4 (Alpha/PostCSS), Lucide React.
- **Componentes de UI:** Localizados em `src/components/*` (`Header`, `Hero`, `AboutUs`, `ServicesSection`, `Testimonials`, `UnitsSection`, `BarberSelector`, `CalendarStep`).
- **Páginas Estáticas e Multi-step:** Localizadas em `src/app/` (`page.tsx` para a home, `agendar/page.tsx` para o fluxo de agendamento em passos, `privacidade/page.tsx` e `termos/page.tsx`).

### 2.2. Conflitos e Ajustes de Migração para Monorepo

Como a stack obrigatória estipula **React + Vite + React Router** para o Frontend e **Node + Fastify + Prisma** para o Backend, faremos uma migração planejada para a estrutura de Monorepo:

| Item                      | Origem (Next.js)                      | Destino (Monorepo - apps/web)                | Estratégia                                                                                                                                                                      |
| ------------------------- | ------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Roteamento**            | App Router (`src/app/.../page.tsx`)   | React Router v6+ (`apps/web/src/routes/...`) | Converter páginas Next.js em componentes de rota normais controlados pelo React Router.                                                                                         |
| **Imagens**               | `next/image` (`<Image />`)            | `<img />` padrão ou componente personalizado | Substituir as importações de `next/image` por elementos nativos de imagem com boas práticas de responsividade (`srcset`, `loading="lazy"`) ou componentes customizados em Vite. |
| **Links**                 | `next/link` (`<Link />`)              | `react-router` (`<Link />`)                  | Alterar as importações do componente `Link`.                                                                                                                                    |
| **Estilos**               | Tailwind CSS v4 no Next.js            | Tailwind CSS v4 no Vite                      | Configurar o build do Vite com suporte nativo ao Tailwind CSS e PostCSS para garantir que todos os gradientes, sombras e cores fiquem idênticos.                                |
| **Código a Reaproveitar** | Todos os arquivos em `src/components` | Mover para `apps/web/src/components`         | Reusar 100% da parte visual de Hero, AboutUs, Footer, e a lógica de seleção de barbeiro e calendário.                                                                           |
| **Código a Remover**      | Arquivos de configuração do Next.js   | Deletar                                      | Deletar `next.config.ts`, `.next/`, `eslint-config-next`, e scripts específicos de build do Next no root.                                                                       |

---

## 3. Arquitetura do Monorepo e Estrutura de Diretórios

O projeto será gerenciado como um **monorepo baseado em pnpm workspaces** e **Turborepo** para orquestração otimizada de builds, linting e testes.

```text
barber-sync/
├── apps/
│   ├── web/                         # Frontend React + Vite + Tailwind v4
│   │   ├── src/
│   │   │   ├── components/          # Componentes visuais reusáveis (Hero, Services, etc.)
│   │   │   ├── hooks/               # Custom hooks (e.g. useAuth, useAppointments)
│   │   │   ├── routes/              # Páginas e roteador (Home, Dashboard, Booking, Careers)
│   │   │   ├── services/            # Clientes da API configurados via Axios / TanStack Query
│   │   │   ├── styles/              # globals.css configurado com Tailwind v4
│   │   │   ├── main.tsx             # Arquivo de bootstrap do Vite
│   │   │   └── App.tsx              # Componente raiz com Providers (Query, Auth)
│   │   ├── vite.config.ts
│   │   └── package.json
│   │
│   └── api/                         # Backend Node.js + Fastify + TypeScript
│       ├── src/
│       │   ├── app.ts               # Instanciação do Fastify e registro de plugins
│       │   ├── server.ts            # Inicialização física do servidor HTTP
│       │   ├── shared/              # Utilitários, JWT, Middlewares globais e Errors
│       │   └── modules/             # Módulos seguindo Clean Architecture simplificada
│       │       ├── auth/
│       │       ├── barber/
│       │       ├── appointment/
│       │       └── ...
│       ├── vitest.config.ts
│       └── package.json
│
├── packages/
│   ├── contracts/                   # Schemas Zod compartilhados e tipos TypeScript inferidos
│   │   ├── src/
│   │   │   ├── auth.ts
│   │   │   ├── barber.ts
│   │   │   ├── appointment.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── database/                    # Camada de Dados (Prisma schema + Migrations + Client)
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   ├── seed.ts
│   │   │   └── migrations/
│   │   ├── src/
│   │   │   └── index.ts             # Export do PrismaClient inicializado
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── eslint-config/               # Configuração unificada do ESLint para o monorepo
│   └── tsconfig/                    # Configurações TypeScript estritas herdadas nos módulos
│
├── docker/
│   ├── docker-compose.yml           # PostgreSQL local + pgAdmin para desenvolvimento
│   └── Dockerfile.api               # build otimizado para deploy em produção do backend
│
├── package.json                     # Scripts root para chamadas do Turbo (dev, build, test, lint)
├── pnpm-workspace.yaml              # Definição dos workspaces do pnpm
├── turbo.json                       # Configuração de pipelines do Turborepo (cache de build/tests)
├── tsconfig.json                    # Arquivo base de referência do TS
└── README.md
```

---

## 4. Modelagem de Banco de Dados (ER) e Multi-tenancy

O BarberSync será estruturado usando um modelo **SaaS Multi-tenant lógico (Single-Database com coluna discriminadora `organizationId`)**. Isso garante excelente custo-benefício, facilidade de manutenção e isolamento de dados por meio de políticas de filtragem rígidas no Backend.

### 4.1. Dicionário de Entidades (Prisma)

#### Organization (Tenant Principal)

Representa a rede de barbearias licenciada.

- `id`: UUID (PK)
- `name`: String
- `slug`: String (Unique) - para domínios ou caminhos personalizados (ex: `barbeariadeluxe`)
- `logoUrl`: String?
- `status`: Enum (`ACTIVE`, `SUSPENDED`)
- `createdAt`, `updatedAt`: DateTime

#### User (Contas e Credenciais)

Gerencia o acesso ao sistema. Um usuário pode ser um cliente, barbeiro, gerente administrativo ou super-admin da plataforma.

- `id`: UUID (PK)
- `email`: String (Unique)
- `passwordHash`: String
- `role`: Enum (`CUSTOMER`, `EMPLOYEE`, `ADMIN`, `SUPER_ADMIN`)
- `createdAt`, `updatedAt`: DateTime

#### Customer (Cadastro de Cliente)

Dados detalhados do cliente de uma organização.

- `id`: UUID (PK)
- `organizationId`: UUID (FK -> Organization)
- `userId`: UUID? (FK -> User, opcional caso o cliente seja cadastrado apenas pela recepção)
- `name`: String
- `phone`: String
- `createdAt`, `updatedAt`: DateTime

#### Unit (Unidades Operacionais)

Filiais físicas pertencentes a uma Organização.

- `id`: UUID (PK)
- `organizationId`: UUID (FK -> Organization)
- `name`: String
- `address`: String
- `phone`: String
- `latitude`: Float?
- `longitude`: Float?
- `openingHours`: JSON (Horários por dia da semana)
- `status`: Enum (`ACTIVE`, `INACTIVE`)
- `createdAt`, `updatedAt`: DateTime

#### Barber (Os Profissionais)

- `id`: UUID (PK)
- `organizationId`: UUID (FK -> Organization)
- `userId`: UUID? (FK -> User)
- `name`: String
- `bio`: String?
- `avatarUrl`: String?
- `rating`: Float (Média de avaliações, padrão: 5.0)
- `status`: Enum (`ACTIVE`, `INACTIVE`)
- `createdAt`, `updatedAt`: DateTime

#### BarberAssignment (Histórico de Vínculo de Barbeiros às Unidades)

Permite que um barbeiro atue em uma ou mais unidades ao longo do tempo, mantendo histórico operacional histórico sem corromper relatórios antigos.

- `id`: UUID (PK)
- `barberId`: UUID (FK -> Barber)
- `unitId`: UUID (FK -> Unit)
- `startDate`: DateTime
- `endDate`: DateTime?
- `createdAt`: DateTime

#### Service (Catálogo de Serviços)

- `id`: UUID (PK)
- `organizationId`: UUID (FK -> Organization)
- `name`: String
- `description`: String?
- `price`: Decimal
- `durationInMinutes`: Int (Determina a ocupação na agenda)
- `status`: Enum (`ACTIVE`, `INACTIVE`)
- `createdAt`, `updatedAt`: DateTime

#### Appointment (Os Agendamentos de Horário)

- `id`: UUID (PK)
- `organizationId`: UUID (FK -> Organization)
- `unitId`: UUID (FK -> Unit)
- `customerId`: UUID (FK -> Customer)
- `barberId`: UUID (FK -> Barber)
- `serviceId`: UUID (FK -> Service)
- `date`: DateTime (Apenas dia para indexação simplificada se necessário, ou guardado como timestamp unificado)
- `startTime`: DateTime (Horário exato de início)
- `endTime`: DateTime (Calculado como `startTime` + `service.durationInMinutes`)
- `status`: Enum (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `NO_SHOW`)
- `createdAt`, `updatedAt`: DateTime

#### Package (Pacotes de Créditos, ex: 4 cortes)

- `id`: UUID (PK)
- `organizationId`: UUID (FK -> Organization)
- `name`: String
- `description`: String?
- `price`: Decimal
- `durationDays`: Int (Validade do pacote)
- `status`: Enum (`ACTIVE`, `INACTIVE`)
- `createdAt`, `updatedAt`: DateTime

#### PackageItem (Definição dos serviços inclusos no pacote)

- `id`: UUID (PK)
- `packageId`: UUID (FK -> Package)
- `serviceId`: UUID (FK -> Service)
- `quantity`: Int (Ex: 4 unidades do serviço Corte)

#### CustomerPackage (Saldos adquiridos pelos clientes)

- `id`: UUID (PK)
- `customerId`: UUID (FK -> Customer)
- `packageId`: UUID (FK -> Package)
- `remainingUses`: Int (Atualizado a cada agendamento quitado por pacote)
- `expiresAt`: DateTime
- `status`: Enum (`ACTIVE`, `EXPIRED`, `EXHAUSTED`)

#### Plan (Planos Mensais Recorrentes de Assinatura)

- `id`: UUID (PK)
- `organizationId`: UUID (FK -> Organization)
- `name`: String
- `description`: String?
- `price`: Decimal (Recorrência mensal)
- `status`: Enum (`ACTIVE`, `INACTIVE`)

#### CustomerPlan (Assinaturas Ativas de Clientes)

- `id`: UUID (PK)
- `customerId`: UUID (FK -> Customer)
- `planId`: UUID (FK -> Plan)
- `startDate`: DateTime
- `nextBillingDate`: DateTime
- `status`: Enum (`ACTIVE`, `PAST_DUE`, `CANCELLED`)

#### Feedback (Depoimento do Cliente)

- `id`: UUID (PK)
- `organizationId`: UUID (FK -> Organization)
- `appointmentId`: UUID (FK -> Appointment, garante que a avaliação veio de um agendamento real)
- `customerId`: UUID (FK -> Customer)
- `barberId`: UUID (FK -> Barber)
- `unitId`: UUID (FK -> Unit)
- `rating`: Int (1 a 5)
- `comment`: String?
- `isApproved`: Boolean (Padrão false, aguarda moderação da administração)
- `createdAt`: DateTime

#### CareerJob (Vagas de Emprego Criadas pela Organização)

- `id`: UUID (PK)
- `organizationId`: UUID (FK -> Organization)
- `title`: String (Ex: "Barbeiro Master")
- `description`: String
- `requirements`: String (Ex: "Experiência de 2 anos em barbas tradicionais")
- `benefits`: String?
- `status`: Enum (`OPEN`, `CLOSED`)
- `createdAt`: DateTime

#### CareerApplication (Inscrições de Candidatos)

- `id`: UUID (PK)
- `jobId`: UUID (FK -> CareerJob)
- `candidateName`: String
- `candidateEmail`: String
- `candidatePhone`: String
- `resumeUrl`: String? (Opcional, ou campo texto com portfólio)
- `coverLetter`: String?
- `status`: Enum (`RECEIVED`, `REVIEWING`, `ACCEPTED`, `REJECTED`)
- `createdAt`: DateTime

---

### 4.2. Estratégia de Isolamento Multi-tenant

Para garantir que funcionários da **Barbearia A** nunca acessem dados da **Barbearia B**:

1. **Identificação do Tenant:** Toda requisição à API conterá um cabeçalho personalizado `X-Tenant-ID` (ou slug extraído da URL/JWT de autenticação).
2. **Fastify Hook (Middleware):** O middleware intercepta a requisição, valida o tenant ativo no banco de dados e o injeta no objeto `request.tenant` (ou `request.organizationId`).
3. **Repository Pattern / Prisma Context:** Nossos repositórios do Prisma NUNCA executarão queries cruas de listagem/escrita sem injetar o parâmetro `organizationId` correspondente ao tenant extraído na requisição.
   - Exemplo: `prisma.appointment.findMany({ where: { organizationId: req.tenantId } })`.

---

## 5. Controle de Acesso Baseado em Perfis (RBAC)

O backend assegura autorizações estritas com base nos seguintes perfis:

```text
SUPER_ADMIN (Global) ──> Gerencia organizações, planos gerais e métricas macro do SaaS.
  │
  ├── ADMIN (Tenant) ──> Gerencia funcionários, unidades, serviços, preços, relatórios e modera feedbacks.
        │
        ├── EMPLOYEE (Tenant) ──> Gerencia agendas, visualiza clientes e realiza check-in de agendamentos.
              │
              └── CUSTOMER (Cliente) ──> Cria e cancela seus agendamentos, avalia serviços e adere a planos/pacotes.
```

### Matriz de Permissões Básica (Exemplos):

| Recurso          | Ação                   | CUSTOMER | EMPLOYEE | ADMIN | SUPER_ADMIN | Enforce Tenant Scope |
| ---------------- | ---------------------- | :------: | :------: | :---: | :---------: | :------------------: |
| **Organization** | Criar/Editar           |    ❌    |    ❌    |  ❌   |             |        Global        |
| **Unit**         | Criar/Editar           |    ❌    |    ❌    |       |             |         Sim          |
| **Barber**       | Adicionar/Editar       |    ❌    |    ❌    |       |             |         Sim          |
| **Service**      | Alterar Preço/Criar    |    ❌    |    ❌    |       |             |         Sim          |
| **Appointment**  | Criar (Para si)        |          |          |       |             |         Sim          |
| **Appointment**  | Editar Agendas Alheias |    ❌    |          |       |             |         Sim          |
| **Feedback**     | Moderar/Aprovar        |    ❌    |    ❌    |       |             |         Sim          |
| **CareerJob**    | Criar Vagas            |    ❌    |    ❌    |       |             |         Sim          |

---

## 6. Fluxos Críticos do Sistema

### 6.1. Fluxo de Autenticação Seguro

```text
[Frontend: Form de Login] ──(email, password)──> [Backend: Fastify Route]
                                                         │
[JWT Token Gerado e Retornado] <──(Contém ID, Tenant, Role)── [Bcrypt compara hash no BD]
```

- **JWT payload:** `id`, `email`, `role`, `organizationId` (se aplicável).
- **Security features:** Armazenamento do token de forma segura (httpOnly cookies para autenticação web para evitar vulnerabilidades XSS) e validação robusta em cada rota protegida.

### 6.2. Fluxo de Agendamento Online e Prevenção de Conflitos

O motor de reservas garante a integridade da agenda por meio de transações e travas lógicas:

```text
Cliente seleciona: Unidade ➔ Serviço ➔ Barbeiro ➔ Data ➔ Horário
                               ↓
Backend valida disponibilidade física:
  1. Barbeiro está ativo e trabalha no dia da semana escolhido? (Horário de funcionamento)
  2. Existe algum agendamento do barbeiro com interseção de horário?
     [Novo Início, Novo Fim] se choca com [Agendamento Existente Início, Fim]
  3. Barbeiro possui um vínculo ativo (BarberAssignment) com a Unidade escolhida nessa data?
                               ↓
Sim? Retorna Erro ➔ Não? Abre transação no Banco, cria Appointment com status 'CONFIRMED'
```

- **Cálculo de Conflitos (Fórmula matemática):**
  Dois intervalos se chocam se: `NovoStartTime < ExistenteEndTime` E `NovoEndTime > ExistenteStartTime`.
  Isso será validado de forma atômica no banco usando transações para evitar _Race Conditions_ (dois clientes reservarem o mesmo horário simultaneamente).

---

## 7. Contratos Compartilhados (Zod)

Para erradicar inconsistências entre a validação do Frontend e do Backend, a pasta `packages/contracts` conterá schemas Zod unificados que serão importados por ambas as pontas.

### Exemplos de Contratos:

```typescript
// packages/contracts/src/auth.ts
import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email("Formato de e-mail inválido."),
  password: z.string().min(6, "A senha deve conter no mínimo 6 caracteres.")
});

export type LoginInput = z.infer<typeof LoginSchema>;
```

```typescript
// packages/contracts/src/appointment.ts
import { z } from "zod";

export const CreateAppointmentSchema = z.object({
  unitId: z.string().uuid("Unidade inválida."),
  barberId: z.string().uuid("Barbeiro inválido."),
  serviceId: z.string().uuid("Serviço inválido."),
  startTime: z.string().datetime("Formato de data de início inválido.")
});

export type CreateAppointmentInput = z.infer<typeof CreateAppointmentSchema>;
```

---

## 8. Estrutura Modular do Backend (Fastify)

A API do Fastify será estruturada de maneira altamente coesa e desacoplada, utilizando os princípios de **Clean Architecture** adaptados para pragmatismo:

```text
apps/api/src/modules/appointment/
├── domain/                      # Entidades de Domínio puras e regras de negócio essenciais
│   └── appointment.entity.ts
├── application/                 # Casos de uso (Use Cases) e interfaces de repositórios
│   ├── create-appointment.ts    # Caso de uso: agendar horário
│   └── appointment.repository.ts
├── infrastructure/              # Implementações de frameworks e adapters de banco
│   └── prisma-appointment.repository.ts
└── presentation/                # Controladores HTTP de rotas
    ├── appointment.controller.ts
    └── appointment.routes.ts
```

- **Separation of Concerns:** Os Casos de Uso em `application/` dependem de abstrações (interfaces de repositórios) e não de tecnologias físicas (como o Prisma). Isso facilita testar a lógica simulando o repositório em memória.
- **Dependency Inversion:** A infraestrutura implementa a interface definida pela camada de aplicação.

---

## 9. Lista Completa de Endpoints da API REST

Todas as respostas de erro e sucesso seguirão o padrão estrito definido no item 26 da especificação:

### Resposta de Sucesso Padrão:

```json
{
  "success": true,
  "data": { ... }
}
```

### Resposta de Erro Padrão:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Dados de entrada incorretos.",
    "details": [{ "field": "email", "message": "E-mail inválido." }]
  }
}
```

### 9.1. Módulo de Autenticação (`/auth`)

- `POST /auth/register` - Registro público de clientes (Gera `User` + `Customer`).
- `POST /auth/login` - Login geral (Retorna JWT token em Cookie httpOnly + Dados básicos do usuário).
- `POST /auth/logout` - Revogação de token.
- `GET /auth/me` - Retorna informações do usuário autenticado no momento.

### 9.2. Módulo de Unidades (`/units`)

- `GET /units` - Lista unidades ativas da Organização (Público).
- `POST /units` - Cadastra nova unidade (Apenas `ADMIN`).
- `PATCH /units/:id` - Atualiza dados da unidade (Apenas `ADMIN`).
- `DELETE /units/:id` - Desativação lógica / exclusão da unidade (Apenas `ADMIN`).

### 9.3. Módulo de Barbeiros (`/barbers`)

- `GET /barbers` - Lista barbeiros ativos da organização (opcional filtro por `:unitId`).
- `POST /barbers` - Cadastra um barbeiro vinculando a um usuário (Apenas `ADMIN`).
- `PATCH /barbers/:id` - Atualiza dados cadastrais (Apenas `ADMIN`).
- `POST /barbers/assign` - Vincula barbeiro a uma unidade via BarberAssignment (Apenas `ADMIN`).
- `DELETE /barbers/:id` - Desativação de barbeiro (Apenas `ADMIN`).

### 9.4. Módulo de Serviços (`/services`)

- `GET /services` - Lista cardápio de serviços (Público).
- `POST /services` - Cadastra serviço (Apenas `ADMIN`).
- `PATCH /services/:id` - Altera dados/preço de serviço (Apenas `ADMIN`).
- `DELETE /services/:id` - Desativa serviço (Apenas `ADMIN`).

### 9.5. Módulo de Agendamentos (`/appointments`)

- `GET /appointments` - Lista agendamentos (Clientes vêem os seus; Funcionários vêem da unidade; Admin vê todos).
- `GET /appointments/availability` - Retorna janelas livres de horários para um barbeiro/dia específico.
- `POST /appointments` - Solicita agendamento (Valida regras de conflito).
- `PATCH /appointments/:id/status` - Altera status do agendamento (Apenas `EMPLOYEE` ou `ADMIN` para atualizar para `COMPLETED`/`NO_SHOW`. `CUSTOMER` pode atualizar para `CANCELLED` respeitando regras de antecedência mínima).

### 9.6. Módulo de Pacotes e Planos (`/packages`, `/plans`)

- `GET /packages` e `GET /plans` - Visualização pública de combos e planos de assinatura.
- `POST /packages` e `POST /plans` - Criação de planos (Apenas `ADMIN`).
- `POST /packages/buy` - Aquisição simulada de pacote pelo cliente.

### 9.7. Módulo de Avaliações (`/feedbacks`)

- `GET /feedbacks` - Retorna feedbacks aprovados para exibição no site (Público).
- `POST /feedbacks` - Envia avaliação pós-atendimento (Apenas `CUSTOMER` dono do `Appointment`).
- `GET /feedbacks/pending` - Lista feedbacks pendentes de aprovação (Apenas `ADMIN`).
- `PATCH /feedbacks/:id/approve` - Modera e aprova avaliação (Apenas `ADMIN`).

### 9.8. Módulo de Carreira (`/careers`)

- `GET /careers/jobs` - Lista de vagas em aberto (Público).
- `POST /careers/jobs` - Criação de vaga (Apenas `ADMIN`).
- `POST /careers/apply/:jobId` - Envio de candidatura de profissional (Público).

---

## 10. Estratégia de Testes Automatizados

O sistema deve possuir testes robustos executados via **Vitest** de forma rápida e confiável.

### 10.1. Testes de Unidade (Domain & Use Cases)

- **Foco:** Testar puramente as regras de negócio sem tocar no banco de dados.
- **Estratégia:** Criar mocks das classes de repositório (ex: `InMemoryAppointmentRepository`) para garantir isolamento absoluto.
- **Exemplo de teste:** Tentar criar um agendamento com data retroativa deve disparar erro de validação.

### 10.2. Testes de Integração (API & Database)

- **Foco:** Testar a persistência real, middleware de autenticação, fluxos multi-tenant e concorrência física.
- **Estratégia:** Utilização de um banco de dados **SQLite em memória** ou dinâmico por arquivo para cada suite de teste. O Prisma se conectará a esse SQLite temporário executando as migrations antes dos testes para garantir que o schema esteja 100% fiel sem sujar o PostgreSQL de dev.
- **Exemplo de teste:** Fazer um `POST /appointments` simulando um cliente autenticado e verificar se o registro correspondente foi gravado no banco de dados com os IDs corretos.

### 10.3. Testes de Isolamento Multi-tenant

- Suite dedicada a testar se um usuário autenticado com tenant ID `A` recebe erro `403 Forbidden` ou dados vazios ao tentar ler ou alterar agendamentos pertencentes ao tenant `B`.

---

## 11. Lista Completa de Dependências do Monorepo

Para manter o projeto performático e livre de inchaço, as bibliotecas utilizadas serão restritas ao indispensável:

### Root do Monorepo (Dev Dependencies & Build)

- `turbo` (Orquestrador de pipelines)
- `typescript` (Compilador estrito)
- `eslint` e `@typescript-eslint/eslint-plugin` (Linting corporativo)
- `prettier` (Formatação de código)

### Backend (`apps/api`)

- `fastify` (Web framework leve e rápido)
- `@fastify/jwt` (Emissão e decodificação de JSON Web Tokens)
- `@fastify/cookie` (Leitura/escrita segura de cookies)
- `@fastify/cors` (Controle de origens)
- `zod` (Validação de schemas)
- `bcrypt` (Criptografia unidirecional de senhas)
- `dotenv` (Gerenciamento de variáveis de ambiente)
- `@prisma/client` (Acesso otimizado ao DB)
- **DevDependencies:** `prisma`, `vitest`, `supertest` (ou `fastify.inject`), `tsx` (Runner TS rápido).

### Frontend (`apps/web`)

- `react` e `react-dom`
- `vite` e `@vitejs/plugin-react` (Build Toolchain moderno)
- `react-router-dom` (Roteador SPA robusto)
- `react-hook-form` e `@hookform/resolvers` (Formulários otimizados baseados em Zod)
- `@tanstack/react-query` (Sincronização e caching de dados assíncronos da API)
- `framer-motion` (Animações de altíssimo nível para experiência cinematográfica)
- `tailwindcss` (Framework CSS de utilitários v4)
- `lucide-react` (Pacote de ícones premium)
- **DevDependencies:** `vitest`, `@testing-library/react`, `@testing-library/jest-dom`.

### Contratos (`packages/contracts`)

- `zod` (Validador e tipador estrito de contratos)

### Banco de Dados (`packages/database`)

- `@prisma/client` e `prisma` (Modelo de dados)

---

## 12. Scripts do Monorepo

No `package.json` raiz, os seguintes scripts estarão disponíveis para o controle centralizado do desenvolvedor:

```json
{
  "scripts": {
    "dev": "turbo run dev --parallel",
    "build": "turbo run build",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "typecheck": "turbo run typecheck",
    "db:migrate": "pnpm --filter @barbersync/database prisma migrate dev",
    "db:seed": "pnpm --filter @barbersync/database prisma db seed"
  }
}
```

---

## 13. Plano de Execução Detalhado (Fases)

### Fase 1 — Fundação do Monorepo

- Inicializar estrutura de workspaces do `pnpm`.
- Configurar Turborepo (`turbo.json`).
- Criar e preencher pacotes estruturais unificados: `packages/tsconfig` e `packages/eslint-config`.
- Configurar `tsconfig.json` e `eslint.config.mjs` globais.
- Criar pastas para as aplicações em `apps/` e inicializar os packages em `packages/`.

### Fase 2 — Database Setup (Infraestrutura)

- Criar `packages/database` e inicializar o Prisma.
- Configurar Docker Compose (`docker-compose.yml`) com PostgreSQL e pgAdmin.
- Desenhar o arquivo `schema.prisma` com todas as entidades descritas na seção 4.
- Gerar a migration inicial e criar o script `seed.ts` para criar o Tenant Admin padrão de testes.
- Configurar suporte ao driver SQLite para a execução ágil da suite de testes automatizados do Backend.

### Fase 3 — Criação dos Contratos

- Desenvolver os schemas do Zod em `packages/contracts` para autenticação, agendamentos, barbeiros, etc.
- Exportar schemas e tipos auto-gerados para uso compartilhado.

### Fase 4 — Fundação do Backend (API Shell)

- Inicializar Fastify em `apps/api`.
- Adicionar tratamento centralizado de erros (Error Handler que captura falhas do Zod e erros customizados).
- Adicionar plugins de segurança: CORS, Cookies, e JWT.
- Implementar hooks/middlewares para extração automática do `Tenant` (Multi-tenancy isolation).

### Fase 5 — Implementação dos Módulos de Domínio (Backend)

Desenvolvimento iterativo dos módulos (Domínio, Repositório Prisma, Casos de Uso, Controller, Testes de Integração):

1. **Auth:** Cadastro de usuário, validação, login e refresh tokens.
2. **Units & Barbers:** Cadastro de filiais, barbeiros e gerenciamento de horários.
3. **Services & Pricing:** Gerenciamento dos serviços e durações.
4. **Appointments:** Motor de agendamento com validação matemática de choque de horários.
5. **Feedbacks:** Envio de notas e aprovação administrativa.
6. **Careers:** Postagem de vagas e recepção de candidaturas.

### Fase 6 — Fundação do Frontend & Design System

- Criar `apps/web` usando Vite + React.
- Configurar Tailwind CSS v4 para aplicar a paleta cinematográfica da Vertex Software.
- Desenvolver Design System base (botões, inputs acessíveis, toasts de notificação, modais glassmorphism, layouts padrão de rotas públicas e painel logado).

### Fase 7 — Migração e Refatoração da Landing Page Pública

- Mover os componentes visuais atuais (`Hero`, `AboutUs`, `ServicesSection`, `Testimonials`, `UnitsSection`, `Footer`) para a estrutura do Vite.
- Substituir dependências do Next.js por componentes puros React e utilitários de roteamento.
- Integrar com TanStack Query para carregar dados dinâmicos da API (unidades, barbeiros, serviços e feedbacks aprovados reais).

### Fase 8 — Fluxo de Agendamento Dinâmico (Customer Experience)

- Transformar o formulário multi-etapas de reserva (`agendar/page.tsx`) em uma jornada dinâmica integrada com a API.
- Buscar em tempo real horários disponíveis no calendário do barbeiro selecionado.
- Validar as escolhas em tempo real e concluir agendamentos reais gravados no PostgreSQL.

### Fase 9 — Painel Operacional e Administrativo (Dashboard)

- Construir a área administrativa segura para gerentes (`ADMIN`) e profissionais (`EMPLOYEE`).
- Desenvolver visualização de agenda diária/semanal (no estilo calendário interactivo).
- Painel para alteração de status de agendamentos (`COMPLETED`, `NO_SHOW`, `CANCELLED`).
- Painel de moderador de depoimentos recebidos e gerenciador de vagas de trabalho.

### Fase 10 — Hardening, Otimização e Auditoria

- Garantir 100% de compilação sem alertas de TypeScript.
- Executar e garantir sucesso em `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`.
- Auditoria de acessibilidade por teclado (aria attributes), responsividade mobile-first completa e performance de animações Framer Motion.
- Documentação completa no README.md cobrindo como subir o Docker e executar migrações.

---

O planejamento acima estabelece um fluxo pragmático, modular e de altíssimo padrão técnico para a materialização do BarberSync pela **Vertex Software**.
