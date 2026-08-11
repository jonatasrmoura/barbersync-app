# BarberSync — Documentação da Arquitetura do Backend (Fase 4)

Este documento oficializa os padrões, as convenções e a fundação arquitetural da API do **BarberSync**.

---

## 1. Clean Architecture e Fluxo da Requisição

O projeto adota uma arquitetura estruturada em **módulos verticais** (por domínio, ex: `customers`, `appointments`) garantindo **Separation of Concerns** (Separação de Preocupações) e um fluxo de dependência unidirecional:

```text
HTTP Request
     ↓
[ Route ]           ➔ Mapeia a URL, intercepta o hook de Auth (JWT) e invoca o Controller correspondente.
     ↓
[ Controller ]      ➔ Analisa e extrai dados (usando Zod), injeta as dependências e invoca o Use Case.
     ↓
[ Use Case ]        ➔ Concentra 100% da Regra de Negócio. Isola a lógica, processa a autorização do Tenant e orquestra ações.
     ↓
[ Repository ]      ➔ Uma interface rigorosa (ex: `CustomerRepository.ts`) definindo como a persistência ocorre abstratamente.
     ↓
[ Prisma Impl ]     ➔ Implementação física do repositório (ex: `PrismaCustomerRepository.ts`), que chama o Banco de Dados.
     ↓
PostgreSQL
```

> **Por que focar em Dependency Injection?**
> A injeção de dependência na inicialização do Use Case (ex: `new CreateCustomerUseCase(fakeRepo)`) viabiliza a criação imediata de Suites de Testes Unitários ultrarrápidos utilizando repositórios falsos (`FakeRepositories`) que operam puramente em memória, evitando testes acoplados ou lentos.

---

## 2. Autenticação e Autorização (RBAC)

O backend depende de um fluxo de **Fastify JWT** encapsulado.

### 2.1. JWT Payload e Decorators
Todo token emitido precisa conter as propriedades:
- `sub`: O identificador UUID real do usuário logado.
- `role`: Seu papel funcional (`CUSTOMER`, `EMPLOYEE`, `ADMIN`, `SUPER_ADMIN`).
- `orgId`: Opcional. Representa a Organização base pela qual ele se autenticou.

No nível do Fastify, nós estendemos a Request (`apps/api/src/shared/auth/fastify.d.ts`) com a propriedade `request.tenant` ativada por um **preHandler global (`authHook.ts`)**.

### 2.2. Multi-Tenancy (O Contexto do Tenant)
A classe fundamental de isolamento no sistema é a **`TenantContext`**.
Sempre que um Controller invoca um Use Case, o primeiro argumento deve obrigatoriamente ser a variável `tenant`:

```typescript
// Exemplo no Use Case
async execute(tenant: TenantContext, id: string): Promise<Customer> {
  const organizationId = tenant.requireOrganization();
  tenant.requireRole(["ADMIN", "SUPER_ADMIN"]);
  // ...
}
```

Isso garante que um desenvolvedor não consegue acidentalmente esquecer de injetar a checagem de organização no repositório. Nenhuma query bruta ao Prisma pode ser realizada sem o argumento `organizationId`.

---

## 3. Gestão Centralizada de Erros

Em `apps/api/src/shared/errors/`, definimos a classe base `AppError`. Ela deve ser a única maneira de um Use Case sinalizar uma falha funcional para o usuário. 

A API evita enviar trace-logs de backend em produção por meio do `ErrorHandler.ts` global:

- **Instâncias de `ZodError`** são interceptadas automaticamente pelo hook do Fastify e devolvidas como erro `400 VALIDATION_ERROR` padronizado.
- **Erros derivados de `AppError`** (`NotFoundError`, `ForbiddenError`, etc.) são convertidos para o Schema seguro de `StandardErrorResponse` da API, respeitando o status code customizado do erro (ex: `404` ou `403`).
- **Erros inesperados (Crashes)** são disfarçados como genéricos `500 INTERNAL_SERVER_ERROR`.

---

## 4. O Módulo de Referência (Customers)

A Fase 4 entregou a fundação de ponta-a-ponta através do módulo genérico de `customers`.
Esse módulo pode ser usado como esqueleto (*boilerplate*) para futuras implementações, já contendo:
- Validação na Route usando schemas expostos por `@barbersync/contracts`.
- Isolamento contextual com `tenant.requireOrganization()`.
- Teste Unitário 100% puro (`CustomerUseCases.test.ts`) consumindo `FakeCustomerRepository`.
- Teste de Integração Física (`customerRoutes.test.ts`) acessando via HTTP (através de `app.inject`), e batendo num container PostgreSQL real instanciado com o schema idêntico à produção.