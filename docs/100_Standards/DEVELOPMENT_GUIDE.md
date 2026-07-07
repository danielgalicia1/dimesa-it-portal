Versión: 1.0
Última actualización: 2026-07-07

# Información General

- Nombre del proyecto: DIMESA IT Portal
- Objetivo: Plataforma de gestión e inventario de activos TI para DIMESA.
- Versión: 1.0

# Filosofía del Proyecto

- La documentación es la fuente de verdad.
- El código refleja la documentación.
- Los procesos tienen prioridad sobre las pantallas.
- Simplicidad antes que complejidad.
- Calidad antes que velocidad.

# Arquitectura

- Feature Based Architecture.
- Frontend:
  - Next.js
  - React
  - TypeScript
  - Tailwind CSS
  - shadcn/ui

- Cada módulo debe ser independiente.
- Reutilizar antes de crear.
- No crear componentes sin reutilización demostrada.
- No crear carpetas vacías.
- No crear archivos sin propósito.

# Convenciones

Código:
- Inglés.

Interfaz:
- Español.

Documentación:
- Español.

Commits:
- Conventional Commits en inglés.

# Flujo de Desarrollo

1. Análisis.
2. Diseño.
3. Arquitectura.
4. Implementación.
5. Validación.
6. Documentación.
7. Commit.

Nunca implementar sin análisis previo.

# Validaciones Obligatorias

Antes de finalizar cualquier tarea ejecutar:

- pnpm lint
- pnpm build

Si alguna validación falla, la tarea no se considera terminada.

# Definition of Done

Una tarea únicamente estará terminada cuando:

- Cumpla el alcance solicitado.
- No rompa funcionalidades existentes.
- Compile correctamente.
- Pase lint.
- Exista una mejora visible en el portal.
- Esté lista para commit.
