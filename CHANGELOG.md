# Changelog

## 2026-08-06 - Cierre de Sprint 10

### Added

- Módulo `/licenses` para Licencias, Suscripciones y Servicios recurrentes.
- Periodicidad mensual, trimestral, semestral, anual y pago único.
- Importe, moneda, próximo pago, vencimiento, renovación automática y anticipación de alertas.
- Historial trazable de pagos y renovaciones.
- Alertas de vencimientos y pagos próximos en el Dashboard.

### Validated

- Migración incremental sin reinicio de base de datos.
- TypeScript, ESLint, build de producción y prueba transaccional reversible.

### Excluded

- Contabilidad, cuentas por pagar, notificaciones externas y almacenamiento de comprobantes.


## 2026-07-20 - Cierre de Sprint 9

### Added

- Ruta `/users/import` para carga masiva de Usuarios asignables.
- Plantilla CSV UTF-8 compatible con Excel y separadores por coma o punto y coma.
- Vista previa por fila con resolución de Área y Ubicación, errores y duplicados.
- Tablas `user_import_batches` y `user_import_batch_items` para trazabilidad del lote.
- Función transaccional `import_people_batch` con autorización operativa en profundidad.
- Huella SHA-256, responsable, fecha, totales e identificadores por importación.

### Changed

- El módulo de Usuarios incorpora acceso directo a Carga masiva.
- Los números de empleado y correos son únicos sin distinguir mayúsculas y minúsculas.
- El Dashboard identifica Sprint 9 como el último Sprint completado.

### Validated

- Vista previa sin escritura y límite de 500 filas.
- Importación completa dentro de una transacción y `ROLLBACK` sin dejar Usuarios ni lotes temporales.
- Supabase DB lint, ESLint, TypeScript y compilación de producción sin errores.

### Excluded

- Archivos `.xlsx`, actualización o baja masiva, cuentas de acceso, roles y reversión automática.

## 2026-07-20 - Refinamiento transversal de paneles

### Changed

- Las tarjetas con encabezado de cualquier módulo ahora se pueden minimizar y expandir individualmente.
- Las secciones del Expediente comparten el mismo comportamiento y permanecen abiertas por defecto.
- El control utiliza semántica nativa, foco visible y etiquetas dinámicas `Minimizar` / `Expandir`.

### Validated

- Comportamiento verificado en Dashboard, Activos TI, Usuarios y Proveedores sin modificar datos operativos.
- ESLint, TypeScript y compilación de producción sin errores.

## 2026-07-20 - Cierre de Sprint 8.3

### Added

- Módulo persistente de Proveedores con listado, búsqueda, filtros, alta, edición, desactivación y reactivación.
- Expediente del Proveedor con información general, contactos, productos y servicios, y relaciones operativas.
- Contactos múltiples con identificación de contacto principal.
- Catálogo de ofertas por tipo: Producto, Licencia/Suscripción o Servicio.
- Categorías para equipo de cómputo, accesorios, consumibles, software, ciberseguridad, nube, soporte y otros.
- Rutas `/providers`, `/providers/new`, `/providers/[id]` y `/providers/[id]/edit`.
- Acceso a Proveedores desde la navegación principal.
- Migración incremental `202607200002_sprint_8_3_providers.sql`.

### Changed

- Activos y Mantenimientos consumen únicamente Proveedores activos para nuevas operaciones.
- Los expedientes conservan la identificación de Proveedores inactivos relacionados históricamente.
- El seed dejó de crear Dell Technologies, HP México y Samsung México.

### Removed

- Tres Proveedores demostrativos sin relaciones operativas.

### Validated

- Alta, Expediente, contacto principal, oferta de Licencia/Suscripción, búsqueda, filtros, desactivación y reactivación.
- Integración del catálogo activo con el formulario de Activos.
- Preservación de los dos Activos reales y de Nestor como `superadmin`.
- Catálogo final limpio después de retirar los registros temporales de prueba.
- Supabase db lint, ESLint, TypeScript y compilación de producción sin errores.

## 2026-07-20 - Cierre de Sprint 8.1

### Removed

- Cinco Activos TI de demostración identificados mediante UUID deterministas.
- Tres Usuarios asignables de demostración.
- Dos asignaciones, un mantenimiento y eventos de Historial asociados exclusivamente a los Activos demostrativos.
- Bloques de personas, Activos, asignaciones y mantenimiento de `supabase/seed.sql`.

### Changed

- El seed queda limitado a catálogos y datos de referencia.
- El Dashboard identifica el estado del proyecto como Sprint 8.1 completado.
- Se agregó la migración incremental `202607200001_sprint_8_1_remove_demo_data.sql` para reproducir la limpieza sin reiniciar la base de datos.

### Preserved

- Copiadora `DM-IMP-100`.
- Cuenta y perfil `Nestor` con rol `superadmin`.
- Once Áreas, cinco Ubicaciones, tipos de Activo y proveedores de referencia.
- Protección inmutable del Historial de Activos.

### Validated

- Supabase confirmó cero Activos y Usuarios con UUID de demostración.
- El portal mostró cero Usuarios asignables y únicamente la copiadora registrada.
- El Dashboard recalculó correctamente sus indicadores y actividad reciente.
- `pnpm.cmd exec supabase db lint --local`, `pnpm.cmd run lint` y `pnpm.cmd run typecheck` finalizaron correctamente.

## 2026-07-20 - Cierre de Sprint 8

### Added

- Servicio `dashboard.service.ts` con consultas paralelas y de solo lectura a Supabase.
- Contrato tipado para métricas, alertas y actividad reciente del Dashboard.
- Indicadores reales de Activos vigentes, disponibles, asignados, en operación, en mantenimiento y Usuarios activos.
- Alertas para mantenimientos activos, retornos vencidos, próximos mantenimientos y Activos registrados pendientes de colocación.
- Estado de carga progresiva y estados controlados de ausencia de datos y error.
- Accesos rápidos a los flujos existentes de Activos TI y Usuarios.

### Changed

- El Dashboard dejó de consumir `mock-data.ts`.
- La actividad reciente ahora utiliza los ocho eventos más recientes de `asset_history`.
- El estado del proyecto muestra el Sprint 8 como completado.
- Las acciones de Licencias, Proveedores y otros módulos futuros dejaron de presentarse como flujos disponibles.

### Validated

- Los indicadores visibles coincidieron con conteos directos y de solo lectura en PostgreSQL.
- La sesión autenticada mostró datos persistentes, alertas y actividad reciente sin errores de aplicación.
- `pnpm.cmd run lint`, `pnpm.cmd run typecheck` y `pnpm.cmd run build` finalizaron correctamente.

## 2026-07-17 - Cierre de Sprint 7.9

### Added

- Módulo persistente de Usuarios asignables con listado, búsqueda, filtros, alta y edición.
- Desactivación y reactivación de usuarios sin eliminar sus asignaciones históricas.
- Acceso al catálogo de Usuarios desde la navegación principal.
- Proceso dedicado para dar de baja un Activo TI con motivo, observaciones y confirmación explícita.
- Datos de baja y evento `asset.retired` dentro del Historial inmutable del activo.
- Migración `202607140002_sprint_7_9_asset_operations.sql` para ubicación opcional y baja trazable.
- Catálogos oficiales de 11 Áreas y 5 Ubicaciones operativas.
- Rol `superadmin` con acceso operativo completo y precedencia sobre Administrador.
- Migraciones incrementales `202607140003_add_superadmin_role.sql` y `202607140004_sprint_7_9_catalogs_and_superadmin.sql`.
- Estado `En operación` para activos compartidos, copiadoras, red e infraestructura que no tienen un usuario individual.
- Sección Operación dentro del Expediente para colocar, reubicar y retirar activos mediante Ubicación, Área y observaciones.
- Eventos `asset.operation_started`, `asset.operation_relocated` y `asset.operation_ended` dentro del Historial.
- Migraciones incrementales `202607140005_add_in_operation_status.sql` y `202607140006_sprint_7_9_operational_placement.sql`.

### Changed

- `/assets/new` registra la identidad, adquisición, perfil técnico y una Ubicación inicial opcional.
- El Área dejó de solicitarse durante el alta y se define al poner el activo en operación o mediante el proceso que corresponda.
- Los activos nuevos inician automáticamente con estado `Registrado`.
- El estado del activo dejó de modificarse desde el formulario general y se controla mediante procesos del ciclo de vida.
- El cierre de mantenimiento ya no permite una baja sin motivo; la operación utiliza el proceso dedicado.
- Un activo que entra a mantenimiento desde `En operación` puede regresar al mismo estado conservando su Ubicación y Área.

### Security

- La baja queda restringida a los roles Administrador y Responsable de TI.
- La base de datos rechaza la baja cuando existe una asignación o mantenimiento activo.
- La base de datos impide colocar un activo en operación mientras tenga una asignación personal o mantenimiento vigente.
- Los usuarios asignables se desactivan lógicamente para conservar la integridad referencial e histórica.
- Nestor quedó registrado como el superadministrador inicial y único perfil activo del entorno local.

### Validated

- Calidad estática y tipos aprobados tras la implementación funcional.
- Migración, seed, compilación de producción y flujos completos validados localmente.
- Migraciones de catálogos y superadministrador aplicadas incrementalmente, sin reiniciar ni borrar la cuenta de Nestor.
- Ciclos `Registrado → En operación → Disponible`, reubicación operativa y `En operación → Mantenimiento → En operación` validados dentro de transacciones reversibles.

## 2026-07-14 - Cierre de Sprint 7.8

### Added

- ADR-003 para adoptar Supabase como plataforma oficial de datos.
- Configuración local, migración inicial y seed reproducible de Supabase.
- Modelo relacional compartido con perfiles, roles, personas, áreas, ubicaciones, proveedores y tipos de Activo TI.
- Persistencia para Activos, asignaciones, mantenimientos e Historial inmutable.
- Modelado inicial de las trece secciones del Expediente del Activo.
- Supabase Auth, sesiones SSR y políticas Row Level Security.
- Formularios de alta, edición, asignación, devolución, apertura y cierre de mantenimiento.
- Búsqueda y filtros funcionales en el listado de Activos TI.
- Control accesible para mostrar u ocultar la contraseña en el acceso al portal.

### Changed

- `asset.service.ts` dejó de consumir Mock Data y utiliza Supabase mediante la frontera de servicios.
- El Dashboard enlaza la acción de registrar un Activo TI con el flujo persistente.
- El Expediente habilita Información General, Usuario Asignado, Hardware, Mantenimiento e Historial.
- La validación de contraseñas informa en español los requisitos de longitud, mayúscula, minúscula y número.

### Fixed

- El estado inicial compartido de los formularios de Activos se separó de `actions.ts` para que los archivos `use server` exporten exclusivamente funciones asíncronas compatibles con Next.js 16.
- Los schemas aceptan los identificadores UUID deterministas del seed mediante `z.guid()`, manteniendo compatibilidad con PostgreSQL y Zod 4.
- Una migración permite el retorno controlado `Asignado → Disponible` cuando la asignación activa ya fue cerrada, sin habilitar cambios manuales inconsistentes.
- El título del login utiliza un color claro explícito para mantener contraste sobre el fondo oscuro.

### Validated

- Migración y seed reproducibles ejecutados en Supabase local con Docker.
- Registro inicial, inicio de sesión, cierre de sesión y protección de rutas.
- Alta, consulta, edición, asignación, devolución y mantenimiento de Activos TI con Historial persistente.
- Lint, TypeScript, compilación de producción y verificación funcional en navegador.

## 2026-07-13 - Cierre de Sprint 7.7

### Changed

- Se cerró formalmente el Sprint 7.7 como completado.
- Se alinearon el estado actual, el roadmap, el Dashboard y el README del portal.
- El Sprint 7.8 quedó registrado como pendiente de definición y sin alcance funcional autorizado.

### Validated

- Arquitectura canónica de carpetas y responsabilidades.
- Ruta dinámica y navegación del Expediente del Activo.
- Framework genérico de entidades y compatibilidad de los adaptadores del Expediente.
- Calidad estática y compilación de producción del portal.

## 2026-07-07 - Sprint 7.7

### Added

- Arquitectura base navegable del Expediente del Activo.
- Ruta dinámica `/assets/[code]` para consultar el expediente de cada activo.
- Cabecera del expediente con nombre, código, estado, tipo y ubicación.
- Navegación por las 13 secciones funcionales del expediente.
- Información General construida con datos del `AssetProvider`.
- Estados vacíos para las secciones planificadas en próximos Sprint.
- Framework genérico de entidades con `EntityExpedient`, `EntityHeader`, `EntityNavigation`, `EntitySection`, `EntityTimeline`, `EntityDocuments` y `EntityRelations`.
- Tarjeta “Estado del Proyecto” en el Dashboard.
- Documentación oficial de arquitectura y roadmap consolidado.
- Estructuras preparadas para componentes compartidos, schemas y futuros seeds de base de datos.

### Changed

- El listado de Activos TI permite acceder al expediente desde el código del activo.
- Se actualizó la especificación funcional con el estado de implementación del Sprint 7.7.
- Se actualizó el estado del proyecto para reflejar el Sprint 7.7.
- Los componentes heredados del Expediente delegan en el framework de entidades para evitar duplicación.
- La carpeta de layout se normalizó a `components/layout`.

## 2026-07-07 - Sprint 7.6

### Added

- Design System empresarial para DIMESA IT Portal.
- Componentes reutilizables `Card`, `PageHeader`, `SectionHeader`, `InfoGrid`, `InfoItem`, `StatusBadge`, `ActionBar`, `EmptyState`, `LoadingState` y `ErrorState`.
- Componentes de Expediente `ExpedientSection`, `ExpedientSectionHeader`, `PropertyGrid`, `PropertyItem`, `TimelineCard` y `DocumentCard`.
- Documentación de componentes, props, casos de uso, ejemplos y convenciones.

### Changed

- Dashboard y Assets reutilizan componentes del Design System sin cambiar su comportamiento.
- `AppCard` conserva compatibilidad y delega su implementación al nuevo componente `Card`.
- Se actualizó el estado del proyecto para reflejar el Sprint 7.6.

## 2026-07-07 - Sprint 7.5.1

### Changed

- Se localizó al español la interfaz visible del Dashboard y del módulo Activos TI.
- Se tradujeron títulos, subtítulos, tarjetas, botones, badges, alertas, mensajes, etiquetas, metadata y textos de navegación.
- Se estableció Español (México) como idioma oficial de la interfaz del portal.
- Se actualizó el estado del proyecto para reflejar el Sprint 7.5.1.

## 2026-07-07 - Sprint 7.5

### Added

- Especificación funcional completa del Expediente del Activo.
- Estructura estándar para Información General, Usuario Asignado, Hardware, Software, Licencias, Garantías, Mantenimiento, Historial, Documentos, Evidencias, Bitácora, Relaciones y Observaciones.
- Definición de campos, tipos de datos, obligatoriedad, edición, fuentes, relaciones, validaciones y casos de uso para cada sección.
- Flujo y diagrama de navegación del Expediente del Activo.

### Changed

- Se actualizó el estado del proyecto para reflejar el Sprint 7.5 y el próximo Sprint 7.6 - Design System.

## 2026-07-07 - Sprint 7.4

### Added

- Primera capa de gestión de estado para Activos TI con React Context y custom hooks.
- `AssetProvider` como fuente de datos del módulo de Activos.
- Servicio de activos preparado para futuras integraciones con API REST, base de datos y Query Engine.
- Tipos compartidos para los activos y su estado.
- Tarjeta informativa con la fuente, el origen y el total de activos cargados.

### Changed

- La pantalla de Activos ahora consume la información mediante `useAssets()`.
- El acceso a Mock Data quedó centralizado en `asset.service.ts`.
- Se actualizó el estado del proyecto para reflejar el Sprint 7.4.

## 2026-06-26

### Added
- Configuración inicial del proyecto Next.js.
- Instalación de Tailwind CSS.
- Integración de shadcn/ui.
- Definición de la arquitectura inicial del frontend.
- Configuración del flujo de trabajo con Codex.
- Primera versión de la página principal de DIMESA IT Portal.

## v0.0.3 - Modelo del Negocio

### Agregado

* Definición de entidades principales.
* Modelo de Activos Tecnológicos.
* Definición de relaciones del negocio.
* Documentación del proceso de alta de equipos.
* Documentación del proceso de baja de equipos.
* Definición del ciclo de vida de un activo.

---

## v0.0.2 - Arquitectura del Sistema

### Agregado

* Arquitectura General.
* Usuarios.
* Autenticación.
* Principios de arquitectura.

---

## v0.0.1 - Fundación del Proyecto

### Agregado

* Repositorio inicial.
* Project Charter.
* Product Vision.
* Estructura del proyecto.
