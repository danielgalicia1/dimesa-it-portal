# Estado actual del proyecto

## Sprint actual

- **Sprint:** 7.7 - Consolidación de la Arquitectura Base
- **Estado:** En progreso

## Seguimiento

- **Última funcionalidad implementada:** framework genérico de entidades y arquitectura base consolidada.
- **Próximo Sprint:** 7.8.

## Decisiones arquitectónicas implementadas

- React Context y custom hooks como primera capa de gestión de estado.
- `AssetProvider` limitado a la ruta de Activos TI para mantener el estado cerca de sus consumidores.
- Acceso a los activos centralizado mediante `asset.service.ts`.
- Mock Data conservado como origen temporal, sin API ni base de datos.
- Contrato `Asset` centralizado en la capa global de tipos.
- Pantalla de Activos desacoplada del origen de datos mediante `useAssets`.
- Frontera de servicio preparada para sustituir Mock Data por API, base de datos o un Query Engine sin cambiar los consumidores.
- Componentes visuales globales centralizados en `components/ui`.
- Patrones funcionales del Expediente centralizados en `components/expedient`.
- Compatibilidad de `AppCard` conservada mediante el componente base `Card`.
- Expediente del Activo disponible mediante la ruta dinámica `/assets/[code]`.
- Secciones del Expediente definidas mediante configuración única y composición del Design System.
- Framework reutilizable de Expedientes centralizado en `components/entities`.
- Componentes heredados de `components/expedient` conservados como adaptadores compatibles.
- Estructura oficial documentada en `ARCHITECTURE.md`.
- Carpetas `layout`, `shared`, `schemas` y `database/seed` normalizadas y delimitadas.
