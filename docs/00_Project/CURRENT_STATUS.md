# Estado actual del proyecto

## Último Sprint cerrado

- **Sprint:** 10 - Licencias y Servicios Recurrentes
- **Estado:** Completado
- **Fecha de inicio:** 6 de agosto de 2026
- **Fecha de cierre:** 6 de agosto de 2026

## Seguimiento

- **Último Sprint cerrado:** 10 - Licencias y Servicios Recurrentes.
- **Alcance autorizado:** licencias, suscripciones y servicios recurrentes; periodicidad, importes, vencimientos, pagos, renovaciones y alertas.
- **Resultado:** módulo `/licenses` para controlar periodicidad, importes, pagos, vigencias, renovaciones y alertas operativas.
- **Sprint activo:** ninguno; el siguiente Sprint permanece pendiente de definición y autorización.

## Sprint 10 cerrado

- Registro de licencias, suscripciones y servicios con periodicidad mensual, trimestral, semestral, anual o pago único.
- Proveedor, modalidad, cantidad, importe, moneda, inicio, vencimiento, próximo pago y renovación automática.
- Expediente con historial de pagos y renovaciones sin sobrescribir movimientos anteriores.
- Alertas del Dashboard para pagos vencidos y próximos según días de anticipación configurables.
- Navegación, alta, consulta y edición disponibles en `/licenses`.
- No incluye contabilidad, cuentas por pagar, notificaciones externas ni archivos de comprobantes.

## Sprint 9 cerrado

### Objetivo

Registrar grupos de colaboradores en `people` mediante CSV, con validación y vista previa antes de modificar la base de datos.

### Alcance completado

- Plantilla UTF-8 compatible con Excel y separadores por coma o punto y coma.
- Máximo de 500 Usuarios y 1 MB por archivo.
- Vista previa por fila con estado válido, duplicado o con error.
- Validación exacta de Áreas y Ubicaciones activas.
- Detección de números de empleado y correos duplicados dentro del archivo y del portal.
- Confirmación explícita con revalidación en servidor.
- Función PostgreSQL transaccional: todos los Usuarios y el lote se registran o ninguno.
- Historial de lotes con archivo, SHA-256, responsable, fecha, totales e identificadores importados.
- Actualización de Usuarios, Activos y Dashboard después de confirmar.

### Límites

- No incluye `.xlsx`, actualizaciones o bajas masivas, cuentas de acceso, roles, sincronizaciones externas ni reversión automática.

### Estado

La implementación, migración incremental y validación de atomicidad quedaron completadas sin conservar datos de prueba.

## Sprint 8.3 cerrado

### Objetivo

Convertir el catálogo técnico `providers` en un módulo operativo para administrar las empresas que suministran productos, licencias, suscripciones y servicios al Departamento de TI.

### Alcance

- Listado, búsqueda y filtros de Proveedores.
- Alta, consulta y edición.
- Desactivación y reactivación sin eliminación física.
- Contactos comerciales, de soporte y facturación.
- Catálogo de productos, licencias, suscripciones y servicios suministrados.
- Expediente del Proveedor con relaciones a Activos, Licencias, Mantenimientos y Garantías.
- Integración con los formularios existentes de Activos y Mantenimientos.
- Acceso desde la navegación principal.
- Retiro incremental de los tres Proveedores demostrativos sin reiniciar la base de datos.
- Conservación de referencias históricas para Proveedores inactivos.

### Límites

- No incluye órdenes de compra, facturación, pagos, cotizaciones, evaluación de Proveedores ni renovaciones automáticas.
- No implementa por completo los módulos de Licencias y Garantías.
- BARCO y ZIMAGO deberán registrarse desde la interfaz con información real; no se convertirán en datos técnicos del seed.

### Estado

La especificación funcional está documentada en `docs/04_Modulos/06_Proveedores.md`. La implementación y validación quedaron completadas.

## Decisiones arquitectónicas implementadas

- React Context y custom hooks como primera capa de gestión de estado.
- `AssetProvider` limitado a la ruta de Activos TI para mantener el estado cerca de sus consumidores.
- Acceso a los activos centralizado mediante `asset.service.ts`.
- Supabase/PostgreSQL adoptado como plataforma de datos oficial mediante ADR-003.
- Contrato `Asset` centralizado en la capa global de tipos.
- Pantalla de Activos desacoplada del origen de datos mediante `useAssets`.
- Dashboard conectado a Supabase mediante un servicio de consulta exclusivo de solo lectura.
- Indicadores, alertas y actividad reciente del Dashboard derivados de `assets`, `asset_maintenances`, `people`, `profiles` y `asset_history`.
- Carga progresiva del Dashboard mediante Server Components y `Suspense`, con estados controlados de error y ausencia de datos.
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
- El seed queda limitado a catálogos y datos de referencia; ya no crea personas, Activos, asignaciones ni mantenimientos demostrativos.
- La depuración de datos demostrativos se ejecuta mediante una migración incremental de UUID conocidos, sin reiniciar la base de datos ni afectar cuentas de acceso.
- El catálogo de Proveedores utiliza la arquitectura `Service -> Provider -> Hook -> Feature` y persistencia Supabase.
- Contactos y ofertas de productos o servicios se administran como entidades relacionadas con estado activo/inactivo.
- Los Proveedores se desactivan sin eliminación física desde la interfaz y conservan sus referencias históricas.
- Activos, Mantenimientos, Licencias y Garantías comparten la entidad `providers` como catálogo operativo.
- Las tarjetas con encabezado y las secciones reutilizables del Expediente pueden minimizarse de forma independiente y permanecen abiertas por defecto.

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
- Indicadores del Dashboard contrastados con conteos directos de PostgreSQL: 6 Activos vigentes, 1 registrado, 2 disponibles, 2 asignados, 0 en operación, 1 en mantenimiento y 3 Usuarios activos.
- Alertas y ocho movimientos recientes verificados sobre datos persistentes.
- Carga, navegación, accesos rápidos y presentación visual del Dashboard verificados en una sesión autenticada.
- Migración `202607200001_sprint_8_1_remove_demo_data.sql` aplicada incrementalmente sin `db reset`.
- Cinco Activos, tres Usuarios, dos asignaciones, un mantenimiento y sus eventos demostrativos retirados.
- PostgreSQL confirmó cero UUID demostrativos, una sola copiadora `DM-IMP-100`, Nestor activo como `superadmin`, 11 Áreas y 5 Ubicaciones.
- La protección inmutable de `asset_history` fue restaurada y verificada después de la depuración administrativa.
- Usuarios, Activos TI y Dashboard verificados en navegador sobre el nuevo estado limpio.
- Migración `202607200002_sprint_8_3_providers.sql` aplicada incrementalmente sin `db reset`.
- Dell Technologies, HP México y Samsung México retirados del seed y de la base local.
- Supabase confirmó cero Proveedores demostrativos, dos Activos reales y Nestor activo como `superadmin`.
- Alta, Expediente, contacto principal, licencia/suscripción, búsqueda, filtros, desactivación y reactivación verificados en navegador.
- El formulario de Activos mostró exclusivamente Proveedores activos.
- El registro temporal de validación y sus relaciones fueron retirados; Proveedores, contactos y ofertas quedaron en cero.
- `pnpm.cmd exec supabase db lint --local`, lint, TypeScript y compilación de producción finalizaron sin errores.
