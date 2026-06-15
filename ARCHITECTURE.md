# WebForge AI — Arquitectura del Sistema

## Visión General

WebForge AI es una plataforma SaaS que permite a cualquier usuario crear landing pages profesionales respondiendo un formulario simple. La IA genera textos de marketing, estructura, SEO y metadatos automáticamente.

---

## Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, Shadcn UI |
| Backend | Next.js API Routes, Server Actions |
| Base de datos | PostgreSQL + Prisma ORM |
| Autenticación | Clerk |
| IA | OpenAI API (GPT-4o) |
| Deploy | Vercel |
| Pagos | MercadoPago (AR) + Stripe (Internacional) |

---

## Principios de Arquitectura

### Clean Architecture
- **Domain Layer**: Entidades y reglas de negocio puras (types/, lib/domain/)
- **Application Layer**: Casos de uso y lógica de aplicación (actions/, services/)
- **Infrastructure Layer**: Implementaciones externas (lib/db, lib/ai, lib/auth)
- **Presentation Layer**: UI y componentes (app/, components/, features/)

### Feature-Based Structure
Cada feature es autocontenida con sus componentes, hooks y lógica.

### SOLID
- **S**: Cada servicio tiene una única responsabilidad
- **O**: Sistema de templates extensible sin modificar existentes
- **L**: Interfaces consistentes entre generadores
- **I**: Interfaces segregadas por dominio
- **D**: Inversión de dependencias via servicios inyectables

---

## Estructura de Carpetas

```
webforge-ai/
├── app/                    # Next.js App Router (páginas y layouts)
│   ├── (auth)/            # Rutas de autenticación (Clerk)
│   ├── (dashboard)/       # Rutas protegidas del dashboard
│   ├── (marketing)/       # Landing page pública
│   ├── api/               # API Routes
│   └── layout.tsx         # Layout raíz
├── components/            # Componentes reutilizables globales
│   ├── ui/               # Shadcn UI components
│   ├── layout/           # Header, Footer, Sidebar
│   └── shared/           # Componentes compartidos
├── features/             # Módulos por funcionalidad
│   ├── projects/         # CRUD de proyectos
│   ├── generator/        # Generación con IA
│   ├── editor/           # Editor visual
│   ├── preview/          # Vista previa
│   └── export/           # Exportación/publicación
├── services/             # Lógica de negocio
│   ├── ai/              # Servicios de OpenAI
│   ├── site-generator/  # Generador de HTML
│   └── seo/             # Generador SEO
├── lib/                  # Utilidades y configuraciones
│   ├── db.ts            # Cliente Prisma
│   ├── auth.ts          # Helpers de Clerk
│   ├── ai.ts            # Cliente OpenAI
│   ├── validations/     # Esquemas Zod
│   └── utils.ts         # Utilidades generales
├── hooks/               # Custom React hooks
├── prisma/              # Schema y migraciones
├── types/               # TypeScript types/interfaces
├── actions/             # Server Actions (Next.js)
├── public/              # Assets estáticos
└── config/              # Configuración de la app
```

### Explicación de carpetas:

| Carpeta | Propósito |
|---------|-----------|
| `app/` | Rutas de Next.js 15 con App Router. Layouts, páginas y API routes. |
| `components/` | Componentes de UI reutilizables sin lógica de negocio. |
| `features/` | Módulos autocontenidos por funcionalidad del producto. |
| `services/` | Lógica de negocio pura, independiente del framework. |
| `lib/` | Clientes, configuraciones y utilidades del sistema. |
| `hooks/` | Custom hooks de React para lógica reutilizable. |
| `prisma/` | Schema de base de datos y migraciones. |
| `types/` | Tipos TypeScript compartidos. |
| `actions/` | Server Actions de Next.js para mutaciones. |
| `config/` | Constantes y configuración de la aplicación. |

---

## Diagrama de Flujo del Usuario

```mermaid
flowchart TD
    A[Usuario llega a WebForge AI] --> B{¿Tiene cuenta?}
    B -->|No| C[Registro con Clerk]
    B -->|Sí| D[Login]
    C --> E[Dashboard]
    D --> E
    E --> F[Crear Nuevo Proyecto]
    F --> G[Completar Formulario]
    G --> H[Generar con IA]
    H --> I[Vista Previa]
    I --> J{¿Satisfecho?}
    J -->|No| K[Editor Visual]
    K --> I
    J -->|Sí| L{¿Plan permite publicar?}
    L -->|No| M[Upgrade Plan]
    L -->|Sí| N[Publicar/Exportar]
    M --> L
    N --> O[Sitio Online]
```

---

## Diagrama de Arquitectura

```mermaid
graph TB
    subgraph Client
        UI[Next.js Frontend]
    end
    
    subgraph Server
        API[API Routes]
        SA[Server Actions]
        SVC[Services Layer]
    end
    
    subgraph External
        OAI[OpenAI API]
        CLK[Clerk Auth]
        DB[(PostgreSQL)]
        S3[Vercel Blob Storage]
    end
    
    UI --> SA
    UI --> API
    SA --> SVC
    API --> SVC
    SVC --> OAI
    SVC --> DB
    SVC --> S3
    UI --> CLK
    API --> CLK
```

---

## Diagrama de Base de Datos

```mermaid
erDiagram
    User ||--o{ Project : has
    Project ||--o{ GeneratedSite : generates
    User ||--o{ Subscription : has
    
    User {
        string id PK
        string email
        string clerkId
        string plan
        datetime createdAt
        datetime updatedAt
    }
    
    Project {
        string id PK
        string userId FK
        string businessName
        string industry
        text description
        string style
        json colors
        json services
        json contact
        json socialMedia
        json generatedContent
        string status
        datetime createdAt
        datetime updatedAt
    }
    
    GeneratedSite {
        string id PK
        string projectId FK
        text html
        json metadata
        json seo
        string slug
        boolean published
        string customDomain
        datetime createdAt
        datetime updatedAt
    }
    
    Subscription {
        string id PK
        string userId FK
        string plan
        string status
        string paymentProvider
        string externalId
        datetime currentPeriodEnd
        datetime createdAt
    }
```

---

## Escalabilidad

### 100 usuarios (MVP)
- Single Vercel deployment
- PostgreSQL en Supabase/Neon (free tier)
- OpenAI API directo
- Cache básico con unstable_cache de Next.js

### 1.000 usuarios
- PostgreSQL dedicado (Neon Pro o Supabase Pro)
- Redis para rate limiting y cache (Upstash)
- Queue system para generación async (Inngest)
- CDN para sitios generados

### 10.000 usuarios
- Database read replicas
- Worker dedicados para generación IA
- Object storage (Vercel Blob/S3) para sitios
- Edge functions para serving de sitios publicados
- Monitoring (Sentry, PostHog)

### Migración a microservicios
Cuando:
- El equipo supera 5 devs
- Se necesitan diferentes ciclos de deploy por servicio
- Un servicio necesita escalar independientemente (ej: generación IA)

---

## Monetización

### Planes

| Feature | Free | Pro ($9/mes AR $4.999/mes) | Business ($29/mes AR $14.999/mes) |
|---------|------|------|----------|
| Proyectos | 1 | Ilimitados | Ilimitados |
| Generaciones IA/mes | 3 | 50 | Ilimitadas |
| Exportar HTML | ❌ | ✅ | ✅ |
| Publicación | ❌ | Subdominio | Dominio custom |
| Soporte | Comunidad | Email | Prioritario |
| Templates premium | ❌ | ✅ | ✅ |
| Analytics | ❌ | Básico | Avanzado |

---

## Roadmap

### MVP — 7 días
- [x] Setup proyecto (Next.js + Prisma + Clerk)
- [ ] Formulario de creación de proyecto
- [ ] Integración OpenAI para generar contenido
- [ ] Generador de HTML de landing page
- [ ] Vista previa del sitio generado
- [ ] Exportar como HTML descargable
- [ ] Deploy en Vercel

### V1 — 30 días
- [ ] Dashboard completo
- [ ] Editor visual básico (drag sections)
- [ ] Sistema de templates (5 estilos)
- [ ] Publicación en subdominio (webforge.site/slug)
- [ ] Sistema de planes con Stripe/MercadoPago
- [ ] SEO automático
- [ ] Responsive design automático

### V2 — 90 días
- [ ] Editor visual avanzado (style editing)
- [ ] Dominio personalizado
- [ ] A/B testing de copies
- [ ] Analytics integrados
- [ ] Regeneración parcial por sección
- [ ] Multi-page sites
- [ ] API pública
- [ ] White-label para agencias
