# Changelog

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
