# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las versiones siguen [Semantic Versioning](https://semver.org/lang/es/).

## [Unreleased]

### Changed

- Fuera la configuración antigua de ESLint (`.eslintrc.json`); la vigente es `eslint.config.mjs`.
- README con la estructura común de todos los proyectos: logo, insignias, enlaces, qué es, stack, instalación, documentación, apoyo, licencia y autor.
- CI con las acciones fijadas por SHA; plantillas de issues y de PR.
- Dependencias a su última versión exacta. TypeScript sigue en 6.0 porque `typescript-eslint` aún no admite la 7.

## [2.0.0] — 2026-11-09

Migración a Express 5 y Mongoose 9, con Node.js 26 (LTS) y dependencias exactas. Las rutas y respuestas de la API no cambian.

### Changed

- **Node.js 26.13.0** (LTS) en `engines`, `.nvmrc` y CI; **pnpm 12.18.0** como `packageManager`.
- **Express 5.3.0** (antes 4.18.2). `Request` tipado con los tipos de Express 5.
- **Mongoose 9.12.0** (antes 7.4.3). El hook `pre('save')` de `Admin` es una función async sin callback `next`.
- **Cloudinary 2.11.0**, **multer 2.5.0**, **bcrypt 6.0.0**, **dotenv 18.0.10**, **jsonwebtoken 9.0.3** y **cors 2.8.6**, cada uno a su versión exacta más reciente.
- **TypeScript 6.0.3**. Se elimina `baseUrl` (deprecado en TS 6).
- **Scripts**: `ts-node` y `nodemon` se sustituyen por `tsx` (`dev` con `tsx watch`, `start` con `tsx`). Se añaden `check`, `build` (`tsc`), `eslint`, `eslint:fix`, `prettier` y `prettier:check`.
- **Calidad**: ESLint 10.14.0 con configuración flat (`typescript-eslint`) y `eslint-config-prettier`. Se sustituye la configuración `standard` de ESLint 8.
- **Formato**: `.prettierrc` estándar con `@trivago/prettier-plugin-sort-imports`.
- CI con `check`, `eslint`, `prettier:check` y `build`.

### Fixed

- `req.user` es opcional en `AdminProfileRequest`, porque Express 5 no permite asignar un tipo con propiedades requeridas al handler.
- Se pasa `String(admin._id)` a `generateJWT`, que espera un `string`.
- `@emnapi/core` y `@emnapi/runtime` fijados a `1.11.3` mediante `overrides` en `pnpm-workspace.yaml`.
