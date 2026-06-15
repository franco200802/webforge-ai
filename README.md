# WebForge AI

> Plataforma SaaS para crear landing pages profesionales con inteligencia artificial.

## Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL (local o Neon/Supabase)
- Cuenta en [Clerk](https://clerk.com)
- API Key de [OpenAI](https://platform.openai.com)

### Setup

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus credenciales

# 3. Inicializar base de datos
npx prisma db push
npx prisma generate

# 4. Ejecutar en desarrollo
npm run dev
```

### Configuración de Clerk

1. Crear una aplicación en [clerk.com](https://clerk.com)
2. Copiar `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` y `CLERK_SECRET_KEY` al `.env.local`
3. Configurar el webhook en Clerk Dashboard:
   - URL: `https://tu-dominio.com/api/webhooks/clerk`
   - Events: `user.created`, `user.deleted`

### Configuración de OpenAI

1. Crear API key en [platform.openai.com](https://platform.openai.com)
2. Copiar la key al `.env.local` como `OPENAI_API_KEY`
3. Asegurarse de tener créditos disponibles

### Base de datos

```bash
# Crear migración
npx prisma migrate dev --name init

# Ver datos
npx prisma studio

# Reset (¡borra todos los datos!)
npx prisma migrate reset
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn UI
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: Clerk
- **AI**: OpenAI GPT-4o
- **Deploy**: Vercel

## Project Structure

```
├── app/                → Pages & API routes (Next.js App Router)
├── actions/            → Server Actions (business logic)
├── components/         → Reusable UI components
├── features/           → Feature modules (self-contained)
├── services/           → Business services (AI, generators)
├── lib/                → Utilities, clients, validations
├── hooks/              → Custom React hooks
├── config/             → App configuration & constants
├── prisma/             → Database schema & migrations
├── types/              → TypeScript type definitions
└── public/             → Static assets
```

## Deploy

```bash
# Deploy a Vercel
npx vercel

# O conectar repo de GitHub a Vercel para auto-deploy
```

### Variables de entorno en Vercel
Agregar todas las variables de `.env.example` en Vercel Dashboard → Settings → Environment Variables.

## Licencia

Privado — Todos los derechos reservados.
