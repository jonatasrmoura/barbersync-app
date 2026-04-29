# 💈 BarberSync | Elite Management Platform

![Next.js](https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

> **BarberSync** é uma plataforma SaaS de alta performance projetada para sincronizar a técnica artesanal da barbearia clássica com a eficiência da engenharia de software moderna. Desenvolvido para oferecer uma experiência "Zero Friction" no agendamento e gestão.

---

## 💎 Diferenciais do Projeto

O BarberSync foi construído sob quatro pilares fundamentais da **Vertex Software**:

- **Estética "High-Conversion":** Design Dark Mode Premium com efeitos de Glassmorphism e gradientes neon (Purple/Pink).
- **Performance Extrema:** Foco em atingir 100/100 no Lighthouse através de otimização de imagens (Next/Image) e CSS-first com Tailwind v4.
- **UX de Aplicativo Nativo:** Fluxo de agendamento em etapas (Progressive Disclosure) sem recarregamento de página.
- **PWA Ready:** Totalmente instalável em dispositivos móveis, funcionando como um app nativo.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (Engine Lightning CSS)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Animações:** Tailwind Animate + Framer Motion (opcional)

---

## 🚀 Funcionalidades Principais

- [x] **Hero Section Cinematográfica:** Impacto visual imediato com otimização de LCP.
- [x] **Gestão de Unidades:** Grid interativo de barbearias com status em tempo real.
- [x] **Catálogo de Serviços:** Listagem dinâmica com tempo de duração e preços.
- [x] **Fluxo de Agendamento Inteligente:** - Seleção de profissionais com perfil e avaliações.
  - Calendário horizontal com scroll-snap otimizado para mobile.
  - Grade de horários dividida por períodos (Manhã, Tarde, Noite).
- [x] **SEO & Meta-tags:** Sitemap.xml, Robots.txt e Manifest dinâmicos.

---

## 💻 Como Rodar o Projeto

### Pré-requisitos

- Node.js 18.x ou superior
- NPM ou PNPM

### Instalação

1. Clone o repositório:

```bash
  git clone [https://github.com/seu-usuario/barbersync.git](https://github.com/seu-usuario/barbersync.git)
```

2. Instale as dependências:

```bash
  npm install
```

3. Configure o arquivo next.config.ts para permitir imagens do Pexels/Unsplash (se necessário).

4. Inicie o servidor de desenvolvimento:

```bash
  npm run dev
```

5. Acesse `http://localhost:3000` para ver a magia acontecer.

---

## 📂 Estrutura de Pastas

```Plaintext
src/
 ├── app/            # Rotas, layouts e metadados (SEO)
 ├── components/     # Componentes de UI (Hero, Stats, Calendar, etc.)
 ├── public/         # Ativos estáticos (Ícones, manifest)
 └── globals.css     # Configurações do Tailwind v4 e variáveis de tema
```

## 📈 Roadmap & Próximos Passos

- [ ] Integração com Backend (NestJS + PostgreSQL)

- [ ] Sistema de Pagamento Antecipado (Stripe/Pix)

- [ ] Dashboard Administrativo para Barbeiros

- [ ] Notificações via WhatsApp Webhook

---

## 👤 Autor

Vertex Software Lord Desenvolvedor — Kaelith
"Sincronizando estilo e tecnologia."
# barbersync-app
