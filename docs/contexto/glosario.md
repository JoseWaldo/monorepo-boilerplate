# Glosario — Boilerplate

## Siglas y acronimos

| Sigla | Significado |
|-------|-------------|
| PWA | Progressive Web App — app web instalable con cache offline |
| ghcr.io | GitHub Container Registry — registro de imagenes Docker de GitHub |
| CUID | Collision-resistant Unique ID — IDs unicos resistentes a colisiones |
| AES-256-GCM | Advanced Encryption Standard 256-bit Galois/Counter Mode — algoritmo de cifrado simetrico usado para datos sensibles |
| JWT | JSON Web Token — token de autenticacion (usado por Better Auth) |
| DTO | Data Transfer Object — objeto para transferir datos entre capas |

## Herramientas del proyecto

| Termino | Descripcion |
|---------|-------------|
| Bun | Runtime de JavaScript/TypeScript, alternativa a Node.js. Incluye bundler, test runner y gestor de paquetes. |
| Turborepo | Build system para monorepos. Cachea tareas y orquesta ejecucion en paralelo. |
| Hono | Web framework ligero para Bun/Node.js. Ruteo, middlewares, validacion. |
| Prisma | ORM para TypeScript. Schema declarativo, migraciones, type safety. |
| Better Auth | Libreria de autenticacion self-hosted. Maneja sesiones, OAuth, email magic links. |
| Vite | Build tool y dev server para frontend. Hot Module Replacement nativo. |
| Oxlint | Linter rapido para JavaScript/TypeScript escrito en Rust. Alternativa a ESLint. |
| Prettier | Formateador de codigo opinionado. Mantiene consistencia de estilo automaticamente. |
| Vitest | Framework de testing compatible con Vite y Bun. API similar a Jest. |
| TanStack Router | Router para React con type safety, file-based routing y data loading. |
| TanStack Query | Libreria de data fetching y cache. Maneja estados de carga, error, refetch. |
| Jotai | State management minimalista para React. Atoms atomicos componibles. |
| Tailwind | Framework CSS utility-first. Estilos via clases atomicas. |
| Zod | Libreria de validacion de schemas para TypeScript. Tipos inferidos desde schemas runtime. |
| Docker Compose | Herramienta para definir y ejecutar aplicaciones multi-contenedor. |
| Husky | Herramienta que ejecuta scripts en hooks de Git (pre-commit, commit-msg). |
| lint-staged | Ejecuta linters solo sobre los archivos staged en Git, haciendo los pre-commit hooks rapidos. |
| Pino | Logger JSON estructurado para Node.js/Bun. El mas rapido del ecosistema. |

## Dominio del proyecto

| Termino | Descripcion |
|---------|-------------|
| Feature | Modulo de frontend o backend que agrupa logica de un dominio (ej. auth, health, users). |
| Atom | Unidad minima de estado en Jotai. Reactivo y componible. |
| Migracion | Cambio versionado del esquema de base de datos generado y aplicado por Prisma. |
| Middleware | Funcion que intercepta requests HTTP antes de llegar al handler (auth, errores, logs). |
| Entrypoint | Script `entrypoint.sh` que se ejecuta al iniciar el contenedor del backend. Aplica migraciones y arranca el servidor. |
| Monorepo | Un solo repositorio Git que contiene multiples proyectos (apps y packages).
