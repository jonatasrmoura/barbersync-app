# BarberSync — Modelagem de Banco de Dados e Domínio

Este documento detalha o modelo de dados, enums, relacionamentos, políticas de isolamento multi-tenant e a estratégia de testes para a camada de persistência do **BarberSync**.

---

## 1. Dicionário de Entidades e Atributos

O banco de dados utiliza o **PostgreSQL** em produção/desenvolvimento e é mapeado de forma estrita através do **Prisma ORM**.

### 1.1. Entidades de Domínio

#### Organization (Tenant)

Representa a empresa/barbearia detentora da conta no BarberSync.

- `id` (UUID, PK): Identificador único.
- `name` (String): Nome comercial da barbearia.
- `slug` (String, Unique): Caminho amigável para rotas (ex: `elitesync` para `elitesync.barbersync.com`).
- `description` (String, Opcional): Detalhes sobre a marca.
- `logoUrl` (String, Opcional): Logotipo comercial.
- `status` (Enum: `ACTIVE`, `SUSPENDED`): Controle de adimplência do tenant.
- `createdAt` / `updatedAt` / `deletedAt`: Timestamps padrão.

#### User (Identidades)

Representa as contas e credenciais de login globais do sistema.

- `id` (UUID, PK): Identificador único.
- `email` (String, Unique): E-mail usado no login.
- `passwordHash` (String): Hash da senha via Bcrypt.
- `role` (Enum: `CUSTOMER`, `EMPLOYEE`, `ADMIN`, `SUPER_ADMIN`): Papel de controle de acesso (RBAC).

#### Unit (Filiais)

Unidades físicas operadas por uma Organização.

- `id` (UUID, PK)
- `organizationId` (UUID, FK -> Organization)
- `name` (String): Nome da unidade (ex: "Unidade Shopping").
- `address` / `number` / `complement` / `neighborhood` / `city` / `state` / `postalCode`: Endereço estruturado.
- `latitude` / `longitude` (Float, Opcional): Geocoordenadas para integrações com mapas.
- `phone` (String): Telefone de contato da unidade.
- `openingHours` (JSON): Estrutura de horários de atendimento (início/fim) mapeada por dia da semana.
- `status` (Enum: `ACTIVE`, `INACTIVE`): Situação operacional da filial.

#### Barber (Os Profissionais)

Perfil profissional de um barbeiro.

- `id` (UUID, PK)
- `organizationId` (UUID, FK -> Organization)
- `userId` (UUID, FK -> User, Unique, Opcional): Vinculação com a identidade do linter (permite ao barbeiro logar no dashboard).
- `name` (String): Nome artístico.
- `bio` (String, Opcional): Resumo profissional.
- `avatarUrl` (String, Opcional): Foto de perfil.
- `phone` / `email` (String, Opcional): Contatos.
- `rating` (Float): Média de avaliações do profissional (padrão: 5.0).
- `status` (Enum: `ACTIVE`, `INACTIVE`): Situação profissional.

#### BarberAssignment (Histórico de Alocação de Barbeiros)

Permite alocar barbeiros em diferentes filiais ao longo do tempo, mantendo a integridade histórica de agendamentos e comissões do passado.

- `id` (UUID, PK)
- `barberId` (UUID, FK -> Barber)
- `unitId` (UUID, FK -> Unit)
- `startDate` (DateTime): Início do vínculo na filial.
- `endDate` (DateTime, Opcional): Encerramento do vínculo na filial.
- `status` (Enum: `ACTIVE`, `INACTIVE`)

#### Customer (Clientes)

Perfil dos clientes atendidos por uma Organização.

- `id` (UUID, PK)
- `organizationId` (UUID, FK -> Organization)
- `userId` (UUID, FK -> User, Unique, Opcional): Conta opcional vinculada para que o cliente realize agendamentos online e compre planos.

#### Service (Catálogo de Serviços)

Cardápio de serviços oferecido por uma Organização.

- `id` (UUID, PK)
- `organizationId` (UUID, FK -> Organization)
- `name` (String): Nome do serviço (ex: "Corte de Elite").
- `description` (String, Opcional): O que inclui no atendimento.
- `price` (Decimal, 10,2): Preço cobrado.
- `durationMinutes` (Int): Duração física do serviço (importante para o motor de reservas).
- `status` (Enum: `ACTIVE`, `INACTIVE`)

#### Appointment (Os Agendamentos de Horário)

Entidade central do sistema.

- `id` (UUID, PK)
- `organizationId` (UUID, FK -> Organization)
- `customerId` (UUID, FK -> Customer)
- `barberId` (UUID, FK -> Barber)
- `unitId` (UUID, FK -> Unit)
- `serviceId` (UUID, FK -> Service)
- `startAt` (DateTime): Timestamp de início.
- `endAt` (DateTime): Timestamp de encerramento (`startAt` + `service.durationMinutes`).
- `status` (Enum: `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `NO_SHOW`): Situação do agendamento.
- `notes` (String, Opcional): Observações do cliente ou do barbeiro.

#### Package, PackageItem & CustomerPackage (Pacotes Promocionais)

Representa compras casadas com desconto (ex: combo de 4 cortes).

- **Package**: Catálogo de pacotes (preço, validade em dias).
- **PackageItem**: Serviços vinculados e suas respectivas quantidades inclusas.
- **CustomerPackage**: Saldos de créditos adquiridos por clientes (`remainingUses` decrementado a cada checkout).

#### Plan & CustomerPlan (Assinaturas Recorrentes)

Prepara o domínio para clubes de fidelidade mensais (ex: cortes ilimitados).

- **Plan**: Definição do plano e preço recorrente.
- **CustomerPlan**: Assinaturas ativas dos clientes contendo `nextBillingDate`.

#### Feedback (Avaliações pós-serviço)

- `id` (UUID, PK)
- `organizationId` (UUID, FK -> Organization)
- `customerId` (UUID, FK -> Customer)
- `appointmentId` (UUID, FK -> Appointment, Unique): Vinculação com o agendamento real para evitar avaliações fakes.
- `barberId` (UUID, FK -> Barber)
- `unitId` (UUID, FK -> Unit)
- `rating` (Int): Nota de 1 a 5.
- `comment` (String, Opcional): Depoimento.
- `status` (Enum: `PENDING`, `APPROVED`, `REJECTED`): Controle para moderação administrativa.

#### CareerJob & CareerApplication (Trabalhe Conosco)

Controle de recrutamento público.

- **CareerJob**: Vagas criadas por uma Organização.
- **CareerApplication**: Candidaturas recebidas (curículo, carta de apresentação e status de contratação).

---

## 2. Multi-Tenancy Estrutural

O BarberSync implementa **Isolamento de Tenant Lógico** através de uma coluna discriminadora indexada (`organizationId`).

```text
[Tabelas Isoladas]
  - Unit (organizationId)
  - Barber (organizationId)
  - Customer (organizationId)
  - Service (organizationId)
  - Appointment (organizationId)
  - Package (organizationId)
  - Plan (organizationId)
  - Feedback (organizationId)
  - CareerJob (organizationId)
```

### Por que essa abordagem foi escolhida?

1. **Performance e Custos:** Manter um único banco com indexação adequada é extremamente mais barato e simples de escalar no início de um SaaS do que gerenciar múltiplos bancos físicos ou múltiplos schemas em tempo de execução.
2. **Consultas Rápidas:** Os repositórios interceptam as consultas, extraindo o tenant do contexto da request, e sempre injetam o filtro `where: { organizationId: req.tenantId }`.

---

## 3. Matriz de Perfis e Permissões (RBAC)

- **SUPER_ADMIN**: Acesso administrativo global à plataforma (gestão de tenants, faturamento macro e estatísticas do SaaS).
- **ADMIN**: Gestor/Dono de uma barbearia específica. Pode gerenciar funcionários, preços de serviços, cadastrar novas unidades e moderar avaliações dentro do escopo do seu tenant.
- **EMPLOYEE**: Barbeiros e recepcionistas do tenant. Podem visualizar agendas da unidade, cadastrar clientes e dar check-in em atendimentos.
- **CUSTOMER**: Clientes finais cadastrados. Podem criar agendamentos, cancelar horários próprios, avaliar atendimentos realizados e assinar combos.

---

## 4. Estratégia de Testes do Database

Nós escolhemos usar um **banco de dados PostgreSQL de teste dedicado (`barbersync_test`)** em vez de SQLite.

### Por que PostgreSQL e não SQLite nos testes?

1. **Enums Nativos:** O SQLite não suporta Enums nativos. Usar SQLite nos testes nos obrigaria a retirar Enums nativos do Prisma ou usar mapeamento de strings genéricas, sacrificando a segurança de dados e indexações nativas no PostgreSQL de produção.
2. **Suporte de Tipagem:** Tipos numéricos precisos como `Decimal` (usado nos preços de serviços e pacotes) se comportam de forma diferente no SQLite.
3. **JSONB:** Campos estruturados em JSON como `openingHours` possuem motores de consulta nativos no PostgreSQL que são incompatíveis com o SQLite.
4. **Isolamento de Suites:** No `beforeAll` de nossa suite de testes, executamos programmaticamente a criação/sincronização do schema no banco de testes através de `npx prisma db push --accept-data-loss` apontando para a string de conexão de teste. Isso garante 100% de paridade funcional com produção, com velocidade excelente e isolamento absoluto de dados de desenvolvimento.
