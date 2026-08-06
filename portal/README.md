# DIMESA IT Portal

> Sistema interno para la gestión integral de Activos TI y procesos operativos del departamento de Tecnologías de la Información de DIMESA.

# DIMESA IT Portal

Sistema para la administración, estandarización y optimización de la operación del área de Tecnologías de la Información de DIMESA.

---

# Objetivo

DIMESA IT Portal tiene como propósito centralizar la información del departamento de TI y estandarizar sus procesos operativos para evitar la dependencia del conocimiento de una sola persona.

El sistema permitirá administrar:

- Activos TI
- Licencias
- Proveedores
- Credenciales
- Mantenimientos
- Consumibles
- Bitácora
- Manuales
- Dashboard operativo

---

# Estado del proyecto

| Módulo | Estado |
|----------|---------|
| Dashboard | ✅ Sprint 8; indicadores, alertas y actividad real desde Supabase |
| Activos TI | ✅ Sprint 7.9; alta, asignación, operación compartida, mantenimiento, baja e Historial |
| Usuarios asignables | ✅ Sprint 7.9; alta, edición, catálogos y activación controlada |
| Licencias | ✅ Sprint 10; contratos recurrentes, pagos, renovaciones y alertas |
| Proveedores | ✅ Sprint 8.3; catálogo, contactos, ofertas, Expediente y relaciones operativas |
| Credenciales | ⏳ Pendiente |
| Mantenimientos | ⏳ Pendiente |
| Bitácora | ⏳ Pendiente |

---

# Tecnologías

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase / PostgreSQL
- Git
- GitHub

Próximamente:

- Google Workspace API
- Vercel

---

# Arquitectura

El proyecto está organizado por módulos funcionales.

```
portal/

app/

components/

features/

services/

types/

utils/
```

Cada módulo será independiente y reutilizará componentes comunes.

---

# Documentación

## Proyecto

docs/00_Project

- Project Charter
- Vision

## Análisis

docs/01_Analisis

- Mapa de Procesos TI
- Entidad Activo
- Ciclo de Vida del Activo

## Arquitectura

docs/02_Arquitectura

- Arquitectura General
- ADR

## Módulos

docs/04_Modulos

- Dashboard
- Activos TI
- Usuarios

---

# Desarrollo local

## Requisitos

- Node.js y pnpm.
- Docker Desktop en ejecución.

## Primer arranque

1. Instala las dependencias:

```bash
pnpm install
```

2. Copia `.env.example` como `.env.local` y conserva la URL local de Supabase.
3. Inicia Supabase:

```bash
pnpm db:start
```

4. Copia el valor local `PUBLISHABLE_KEY` mostrado por Supabase en `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dentro de `.env.local`. Nunca uses `SECRET_KEY` ni `SERVICE_ROLE_KEY` en variables públicas.
5. Inicia Next.js:

```bash
pnpm dev
```

6. Abre [http://localhost:3000](http://localhost:3000).

El primer usuario creado desde `/login` inicializa el rol de superadministrador. Los registros posteriores reciben el rol de consulta hasta que un perfil autorizado los habilite.

Para detener la plataforma local:

```bash
pnpm db:stop
```

---

# Flujo de desarrollo

Cada nueva funcionalidad seguirá este proceso:

1. Análisis
2. Reglas de negocio
3. Entidades
4. Arquitectura
5. Diseño de interfaz
6. Implementación
7. Revisión
8. Documentación
9. Commit

---

# Principios del proyecto

- La información no debe depender de una sola persona.
- Todo movimiento genera historial.
- Todo proceso debe ser trazable.
- El sistema administrará procesos, no solamente información.
- Todo gira alrededor de los Activos TI.

---

# Roadmap

- **Último Sprint cerrado:** 9 - Carga Masiva de Usuarios Asignables.
- **Estado:** completado el 20 de julio de 2026.
- **Resultado:** importación CSV con vista previa, validación estricta, operación atómica e Historial de lotes.
- **Siguiente Sprint:** pendiente de definición y autorización.

Consulta el [roadmap oficial](../docs/00_Project/ROADMAP.md) para conocer el historial y los bloques posteriores.
