# Estado actual del proyecto

## Último Sprint cerrado

- **Sprint:** 7.9 - Operaciones de Inventario y Usuarios
- **Estado:** Completado
- **Fecha de inicio:** 14 de julio de 2026
- **Fecha de cierre:** 17 de julio de 2026

## Seguimiento

- **Último Sprint cerrado:** 7.9 - Operaciones de Inventario y Usuarios.
- **Alcance autorizado:** alta simplificada, Usuarios asignables, catálogos de Áreas y Ubicaciones, superadministrador, baja controlada y ubicación operativa de activos sin usuario individual.
- **Resultado:** operaciones esenciales del inventario completadas con persistencia, catálogos oficiales, permisos, estado `En operación` y trazabilidad.
- **Sprint activo:** ninguno; el siguiente Sprint permanece pendiente de definición y autorización.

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
- Catálogo de Usuarios asignables implementado sobre `people`, separado de las cuentas de acceso almacenadas en `profiles`.
- Ubicación del Activo TI opcional durante el registro y disponible en procesos posteriores.
- Baja del activo modelada como estado terminal, sin eliminación física y con motivo persistente.
- Rol `superadmin` incorporado a autenticación, Row Level Security y permisos operativos.
- Nestor establecido como superadministrador inicial y único perfil activo del entorno local.
- Catálogos oficiales de Áreas y Ubicaciones versionados mediante migración y seed.
- Asignación personal y ubicación operativa separadas: `Asignado` identifica un responsable individual y `En operación` identifica activos compartidos o de infraestructura con Ubicación y Área obligatorias.
- La Ubicación inicial es opcional durante el alta; el Área se registra mediante el proceso dedicado de Operación.

## Validación de cierre

- Entorno local de Supabase iniciado con Docker y esquema reproducido mediante migraciones y seed versionados.
- Creación de cuenta inicial, inicio de sesión, cierre de sesión y protección de rutas verificados.
- Alta, consulta, edición, asignación, devolución, mantenimiento e Historial de Activos TI verificados sobre persistencia local.
- Calidad estática, tipos y compilación de producción aprobados.
- Alta de activo con Ubicación inicial opcional y sin Área, CRUD funcional de Usuarios y desactivación/reactivación verificados.
- Baja controlada, bloqueos operativos y registro del evento en Historial verificados.
- Nestor preservado y promovido incrementalmente a `superadmin`; la cuenta temporal de pruebas fue retirada.
- Las 11 Áreas y 5 Ubicaciones solicitadas fueron verificadas directamente en PostgreSQL.
- Puesta en operación, reubicación, retiro de operación y retorno desde mantenimiento verificados con Historial y sin conservar datos de prueba.
