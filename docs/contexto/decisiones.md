# Decisiones Tecnicas — Boilerplate

## Patron modules/ por feature en backend

**Por que:** Organizacion simple y pragmatica. Cada feature (auth, health) vive en su propio modulo autocontenido con sus rutas y middlewares. Facil de navegar y escalar sin sobre-ingenieria. Lo compartido va en `shared/`.

**Descartado:** Clean Architecture (demasiadas capas y abstraccion innecesaria para un proyecto de este tamano). Arquitectura plana (dificil de escalar con multiples features).

## Monorepo con Turborepo + Bun workspaces

**Por que:** Un solo repo para frontend y backend. Turborepo cachea builds y lint. Bun por velocidad.

**Descartado:** NX, Lerna, dos repos separados.

## Better Auth sobre Auth0, Clerk o NextAuth

**Por que:** Self-hosted, sin limites de usuarios gratuitos, open source. Better Auth funciona con cualquier framework y esta disenado para Bun.

**Descartado:** Auth0/Clerk (costos por usuario), NextAuth (acoplado a Next.js).

## Prisma sobre Drizzle, Knex o SQL raw

**Por que:** Tipado automatico del schema, migraciones declarativas, buena DX con Prisma Studio.

**Descartado:** Drizzle (mas ligero pero diferente DX), Knex (demasiado bajo nivel), SQL raw (sin type safety).

## AES-256-GCM para datos sensibles

**Por que:** Datos sensibles se cifran con AES-256-GCM usando una clave de 32+ caracteres (`ENCRYPTION_KEY`).

**Descartado:** Almacenar en texto plano (riesgo de seguridad), hashing (necesidad de recuperar el valor).

## Prefijo `tbl_` en tablas de base de datos

**Por que:** Evitar colisiones con palabras reservadas de PostgreSQL. Consistencia visual en el schema.

**Descartado:** Nombres sin prefijo (riesgo de colision con tablas de sistema).

## Tailwind v4

**Por que:** v4 tiene `@theme` y `@utility` nativos que mapean directamente a CSS custom properties. Sin necesidad de `tailwind.config.ts`.

**Descartado:** Tailwind v3 (requiere archivo de configuracion separado). CSS Modules (mas boilerplate).

## Sin dependencias de UI externas

**Por que:** Control total sobre el markup, estilos y comportamiento. Menos dependencias que mantener.

**Descartado:** Radix UI, Headless UI, Shadcn/ui.

## PWA con vite-plugin-pwa

**Por que:** Instalable en movil, cache offline, service worker automatico. Sin necesidad de app nativa.

**Descartado:** React Native / Expo (mas complejidad, dos codebases).
