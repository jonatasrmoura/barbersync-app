# BarberSync — Camada de Contratos de API (packages/contracts)

Este documento descreve as decisões de design, convenções de nomenclatura, estruturas de dados e regras de validação unificadas presentes no pacote `@barbersync/contracts`.

---

## 1. Organização do Pacote

O pacote `@barbersync/contracts` é uma biblioteca isolada de validação baseada em **Zod**. Ele não possui dependências com o banco de dados (Prisma) ou com frameworks HTTP (Fastify/Express), tornando-o 100% portátil para ser consumido tanto no Frontend (formulários, requisições do React Query) quanto no Backend (validação de payloads, documentação de rotas).

```text
packages/contracts/src/
├── common/             # Elementos transversais (Id, Money, Erros, Paginação)
├── auth/               # Login, Cadastro, Troca de senha
├── organizations/      # Gestão de Tenants (cadastro/update)
├── units/              # Filiais e horários de funcionamento (Opening Hours)
├── barbers/            # Barbeiros e alocações de filiais
├── customers/          # Clientes
├── services/           # Cardápio de serviços e durações
├── appointments/       # Agendamentos e alterações de status
├── packages/           # Combos promocionais de serviços
├── plans/              # Assinaturas mensais recorrentes
├── feedback/           # Notas e depoimentos
├── careers/            # Vagas de emprego e candidaturas
├── index.ts            # Ponto de exportação unificado
└── index.test.ts       # Suite de testes unitários de validação
```

---

## 2. Convenções de Nomenclatura (Naming Conventions)

Para manter a clareza e previsibilidade ao importar contratos, dividimos os schemas em duas categorias principais:

### 2.1. Schemas de Entrada (Requests/Payloads)
Nomes descritivos baseados na ação que validam, usando o sufixo `Schema` para o objeto Zod, e exportando seu respectivo tipo TypeScript inferido de forma explícita.
- **Formato:** `[Ação][Recurso]Schema` (ex: `CreateBarberSchema`, `UpdateUnitSchema`).
- **Tipos TypeScript:** `CreateBarber`, `UpdateUnit` (inferidos via `z.infer<typeof ...>`).

### 2.2. Schemas de Saída (Responses/DTOs)
Usados para validar as respostas da API no backend, garantindo que campos confidenciais do banco (como `passwordHash`) sejam expurgados antes do envio, e fornecendo tipagem estrita para o cliente HTTP no frontend.
- **Formato:** `[Recurso]ResponseSchema` (ex: `BarberResponseSchema`, `AppointmentResponseSchema`).
- **Tipos TypeScript:** `BarberResponse`, `AppointmentResponse`.

---

## 3. Padrões de Dados Transversais

### 3.1. Valores Monetários (Money)
Utilizamos **representações de string decimal** (`MoneySchema`) para transportar dinheiro na API (ex: `"65.00"`).

#### Por que string e não number?
Linguagens como JavaScript/TypeScript representam números como pontos flutuantes de precisão dupla (IEEE 754), o que causa erros clássicos de arredondamento em operações matemáticas simples de soma e subtração financeira (ex: `0.1 + 0.2 === 0.30000000000000004`).
Ao trafegar dinheiro como string decimal (`"65.00"`), garantimos paridade perfeita com o tipo `Decimal` do PostgreSQL/Prisma sem perda de centavos.

#### Validação Zod:
```typescript
export const MoneySchema = z.string().regex(/^\d+(\.\d{1,2})?$/, {
  message: "O valor monetário deve ser uma representação decimal válida (ex: 65.00)"
});
```

### 3.2. Formato de Datas (Dates)
Trabalhamos estritamente com strings compatíveis com a especificação **ISO 8601** (`YYYY-MM-DDTHH:mm:ss.sssZ`), utilizando `z.string().datetime()` no Zod. Isso elimina qualquer ambiguidade de timezone entre o navegador do usuário e o servidor de banco de dados.

### 3.3. Horários de Funcionamento (Opening Hours)
O horário de funcionamento é modelado como um JSON estruturado. Criamos uma validação rígida que garante horas no formato de 24h (`HH:MM`):

```typescript
export const TimeRangeSchema = z.object({
  start: z.string().regex(/^([0-1]\d|2[0-3]):[0-5]\d$/, "Formato esperado: HH:MM"),
  end: z.string().regex(/^([0-1]\d|2[0-3]):[0-5]\d$/, "Formato esperado: HH:MM")
});

export const OpeningHoursSchema = z.object({
  monday: TimeRangeSchema.nullable().default(null),
  tuesday: TimeRangeSchema.nullable().default(null),
  wednesday: TimeRangeSchema.nullable().default(null),
  thursday: TimeRangeSchema.nullable().default(null),
  friday: TimeRangeSchema.nullable().default(null),
  saturday: TimeRangeSchema.nullable().default(null),
  sunday: TimeRangeSchema.nullable().default(null)
});
```

---

## 4. Contratos de Resposta da API (Response Wrapping)

A API do BarberSync segue um padrão estrito de embalamento de respostas:

### 4.1. Resposta de Sucesso Padrão
Garantida pelo helper `createSuccessResponseSchema(dataSchema)`:
```typescript
{
  "success": true,
  "data": { ... }
}
```

### 4.2. Resposta de Sucesso Paginada
Garantida pelo helper `createPaginatedResponseSchema(dataSchema)`:
```typescript
{
  "success": true,
  "data": [ ... ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 120,
    "totalPages": 6
  }
}
```
*Observação:* O limite máximo de registros por página é travado em **100** para mitigar riscos de denial-of-service (DoS) acidentais.

### 4.3. Resposta de Erro Padronizada
Validada pelo `StandardErrorResponseSchema`:
```typescript
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Dados de entrada incorretos.",
    "details": [
      {
        "field": "email",
        "message": "Formato de e-mail inválido."
      }
    ]
  }
}
```

---

## 5. Dependências

O pacote de contratos é extremamente leve e focado em alta performance de carregamento:
- **`zod`**: Única dependência de produção direta (utilizada para construir todos os schemas).
- **`typescript`** e **`vitest`**: Dependências de desenvolvimento exclusivas para typecheck e execução de suites de testes unitários.
