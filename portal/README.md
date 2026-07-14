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
| Dashboard | ✅ Implementado |
| Activos TI | 🟡 Sprint 7.8; flujo persistente en implementación |
| Licencias | ⏳ Pendiente |
| Proveedores | ⏳ Pendiente |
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

---

# Cómo ejecutar el proyecto

```bash
pnpm install
pnpm dev
```

Abrir:

http://localhost:3000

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

- **Sprint actual:** 7.8 - Activos TI Funcional y Plataforma de Datos.
- **Estado:** en progreso desde el 13 de julio de 2026.
- **Alcance:** Supabase/PostgreSQL y primer flujo vertical persistente de Activos TI.

Consulta el [roadmap oficial](../docs/00_Project/ROADMAP.md) para conocer el historial y los bloques posteriores.
