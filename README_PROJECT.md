# 🏗️ Estrutura do Projeto: Auction System Premium

O projeto está organizado para facilitar a gestão e a escalabilidade.

## 📂 Pastas e Organização

### 1. Frontend (`/frontend`)
O "rosto" do sistema, focado em uma experiência de usuário fluída e premium.
- **`src/app`**: Rotas da aplicação (Home, Registro, Lote, Dashboard Admin).
- **`src/components`**: Componentes reutilizáveis organizados por contexto (Home, Register, Layout).
- **`src/lib`**: Utilitários (Validações de CPF/CNPJ, máscaras).
- **`src/app/globals.css`**: Design System baseado no padrão Landrini.

### 2. Backend (`/backend`)
O "cérebro" do sistema, responsável pela lógica de negócio e tempo real.
- **`src`**: Módulos do NestJS.
- **`prisma/schema.prisma`**: Definição do banco de dados PostgreSQL.
- **`src/main.ts`**: Ponto de entrada da API.

---

## 🛠️ Tecnologias Instaladas

### Frontend
- **Next.js 14**: Framework principal.
- **Tailwind v4**: Estilização ultra-rápida.
- **Lucide React**: Biblioteca de ícones moderna.
- **Framer Motion**: Animações de alto nível.

### Backend
- **NestJS**: Framework de backend escalável.
- **Prisma**: ORM para comunicação com o banco de dados.
- **Class Validator**: Garantia de integridade dos dados enviados.

---

## 🚀 Como Rodar o Projeto Localmente

### Frontend
1. Navegue até a pasta: `cd frontend`
2. Inicie o servidor: `npm run dev`
3. Acesse: `http://localhost:3000`

### Backend
1. Navegue até a pasta: `cd backend`
2. Inicie o servidor: `npm run start:dev`
