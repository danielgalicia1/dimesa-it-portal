# Estado actual del proyecto

## Último Sprint cerrado

- **Sprint:** 7.8 - Activos TI Funcional y Plataforma de Datos
- **Estado:** Completado
- **Fecha de inicio:** 13 de julio de 2026
- **Fecha de cierre:** 14 de julio de 2026

## Seguimiento

- **Último Sprint cerrado:** 7.8 - Activos TI Funcional y Plataforma de Datos.
- **Alcance autorizado:** Supabase/PostgreSQL como plataforma central y Activos TI como primer flujo vertical persistente.
- **Resultado:** migraciones, seed, autenticación y flujo persistente de Activos TI implementados y validados localmente.
- **Sprint activo:** ninguno; Sprint 7.9 permanece pendiente de definición y autorización.

## Decisiones arquitectónicas implementadas

- React Context y custom hooks como primera capa de gestión de estado.
- `AssetProvider` limitado a la ruta de Activos TI para mantener el estado cerca de sus consumidores.
- Acceso a los activos centralizado mediante `asset.service.ts`.
- Supabase/PostgreSQL adoptado como plataforma de datos oficial mediante ADR-003.
- Contrato `Asset` centralizado en la capa global de tipos.
- Pantalla de Activos desacoplada del origen de datos mediante `useAssets`.
- Frontera de servicios conectada a Supabase mediante clientes de servidor y Server Actions validadas con Zod.
- Autenticación basada en Supabase Auth y autorización en profundidad mediante Row Level Security.
- Migraciones y seeds versionados en `portal/supabase`.
- Componentes visuales globales centralizados en `components/ui`.
- Patrones funcionales del Expediente centralizados en `components/expedient`.
- Compatibilidad de `AppCard` conservada mediante el componente base `Card`.
- Expediente del Activo disponible mediante la ruta dinámica `/assets/[code]`.
- Secciones del Expediente definidas mediante configuración única y composición del Design System.
- Framework reutilizable de Expedientes centralizado en `components/entities`.
- Componentes heredados de `components/expedient` conservados como adaptadores compatibles.
- Estructura oficial documentada en `ARCHITECTURE.md`.
- Carpetas `layout`, `shared`, `schemas` y `database/seed` normalizadas y delimitadas.

## Validación de cierre

- Entorno local de Supabase iniciado con Docker y esquema reproducido mediante migraciones y seed versionados.
- Creación de cuenta inicial, inicio de sesión, cierre de sesión y protección de rutas verificados.
- Alta, consulta, edición, asignación, devolución, mantenimiento e Historial de Activos TI verificados sobre persistencia local.
- Calidad estática, tipos y compilación de producción aprobados.
