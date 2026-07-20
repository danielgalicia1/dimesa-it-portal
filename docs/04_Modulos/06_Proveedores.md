# Módulo de Proveedores

## Estado

- **Sprint:** 8.3 - Gestión de Proveedores
- **Estado:** Completado
- **Fecha de autorización:** 20 de julio de 2026
- **Fecha de cierre:** 20 de julio de 2026

## Objetivo

Administrar las empresas que suministran productos, licencias, suscripciones o servicios al Departamento de TI, y mantener sus relaciones con Activos TI, Mantenimientos, Licencias y Garantías.

El módulo sustituirá el catálogo demostrativo actual por información operativa capturada desde el portal.

## Decisión de dominio

Un Proveedor representa a la empresa con la que DIMESA mantiene la relación comercial u operativa. La marca, fabricante o plataforma suministrada es información distinta.

Ejemplos:

- **BARCO** es el Proveedor; AnyDesk, Bitdefender y AWS son marcas o plataformas; las licencias y servicios contratados son sus ofertas.
- **ZIMAGO** es el Proveedor; computadoras ensambladas, cartuchos y kits de teclado y mouse son productos suministrados.

Un Proveedor puede suministrar múltiples tipos de oferta simultáneamente. No se limitará a una sola categoría.

## Alcance funcional

### Listado

- Ruta `/providers`.
- Búsqueda por nombre del Proveedor, contacto, producto, servicio, marca o plataforma.
- Filtros por estado y tipo de oferta.
- Resumen de productos y servicios suministrados.
- Conteos de relaciones con Activos, Licencias, Mantenimientos y Garantías.
- Acciones para consultar, editar, desactivar y reactivar.

### Alta y edición

- Ruta `/providers/new`.
- Ruta `/providers/[id]/edit`.
- Validación de nombre único.
- Captura de información general y contactos.
- Alta y edición de productos y servicios suministrados.
- Desactivación y reactivación sin eliminación física.

### Expediente

- Ruta `/providers/[id]`.
- Cabecera con nombre, estado, contacto principal y categorías atendidas.
- Secciones de Información General, Contactos, Productos y Servicios, Activos, Licencias, Mantenimientos y Garantías.
- Uso del framework reutilizable de Expedientes existente en `components/entities`.

## Datos administrados

### Proveedor

| Campo | Obligatorio | Regla |
|---|---:|---|
| Nombre comercial | Sí | Único y con un mínimo de 2 caracteres. |
| Razón social | No | Información descriptiva de la empresa. |
| RFC | No | Único cuando se registre. |
| Correo general | No | Formato válido. |
| Teléfono general | No | Texto normalizado. |
| Sitio web | No | URL válida. |
| Notas | No | Información operativa no sensible. |
| Estado | Sí | Activo o inactivo. |

### Contactos

| Campo | Obligatorio | Regla |
|---|---:|---|
| Nombre | Sí | Persona o área de contacto. |
| Función | No | Comercial, soporte, facturación u otra. |
| Correo | No | Formato válido. |
| Teléfono | No | Texto normalizado. |
| Contacto principal | Sí | Solo uno por Proveedor. |
| Estado | Sí | Activo o inactivo. |

### Productos y servicios

| Campo | Obligatorio | Regla |
|---|---:|---|
| Nombre | Sí | Nombre de la oferta suministrada. |
| Tipo | Sí | Producto, Licencia/Suscripción o Servicio. |
| Marca o plataforma | No | Fabricante, editor o plataforma relacionada. |
| Categoría | Sí | Equipo de cómputo, accesorios, consumibles, ciberseguridad, nube u otra. |
| Descripción | No | Alcance operativo de la oferta. |
| Estado | Sí | Activo o inactivo. |

## Relaciones

El Proveedor se relacionará con:

- `assets.acquisition_provider_id` para identificar al proveedor de adquisición.
- `asset_maintenances.provider_id` para servicios externos de mantenimiento.
- `licenses.provider_id` para licencias y suscripciones.
- `asset_warranties.provider_id` para garantías.

Los productos y servicios registrados en el Proveedor serán un catálogo descriptivo. Las cantidades, costos, vencimientos y movimientos reales permanecerán en el módulo operativo correspondiente.

## Reglas funcionales

- Solo los Proveedores activos estarán disponibles en nuevas selecciones.
- Los Proveedores inactivos continuarán visibles en registros históricos.
- No se permitirá la eliminación física desde la interfaz.
- Desactivar un Proveedor no modificará ni eliminará sus relaciones existentes.
- La marca o plataforma no se tratará automáticamente como Proveedor.
- Un Proveedor podrá tener productos, licencias y servicios simultáneamente.
- La lectura estará disponible para cuentas autenticadas.
- La escritura requerirá un rol operativo autorizado por Row Level Security.
- El Historial deberá conservar el nombre del Proveedor relacionado aun cuando este se encuentre inactivo.

## Datos demostrativos actuales

Los registros Dell Technologies, HP México y Samsung México provienen del seed demostrativo original. No tienen relaciones con Activos, Licencias, Mantenimientos ni Garantías actuales.

Sprint 8.3 deberá retirarlos mediante una migración incremental, sin ejecutar `db reset` y sin afectar información durable.

BARCO y ZIMAGO no se insertarán como datos técnicos del seed. Deberán poder registrarse desde la interfaz con su información real.

## Integraciones

- El formulario de Activos consumirá Proveedores activos para la adquisición.
- El flujo de Mantenimiento consumirá Proveedores activos para servicios externos.
- Los futuros módulos de Licencias y Garantías utilizarán el mismo catálogo.
- El Expediente del Proveedor mostrará automáticamente las relaciones existentes.
- La navegación principal incorporará el acceso a Proveedores.

## Criterios de aceptación

- Existe un listado persistente de Proveedores con búsqueda y filtros.
- Se puede registrar, consultar y editar un Proveedor.
- Se puede desactivar y reactivar sin eliminar relaciones.
- Se pueden administrar contactos y productos o servicios suministrados.
- Un mismo Proveedor puede registrar ofertas de diferentes tipos.
- BARCO puede representar AnyDesk, Bitdefender y AWS como ofertas distintas.
- ZIMAGO puede representar equipo ensamblado, consumibles y accesorios como ofertas distintas.
- Activos y Mantenimientos consumen el catálogo activo sin opciones demostrativas.
- Los Proveedores inactivos permanecen identificables en expedientes históricos.
- Las relaciones existentes se muestran en el Expediente del Proveedor.
- Los tres Proveedores demostrativos son retirados incrementalmente.
- Row Level Security protege las operaciones de escritura.
- Migraciones, lint, tipos, compilación y navegación autenticada son verificados antes del cierre.

## Fuera de alcance

- Órdenes de compra.
- Facturación, pagos y cuentas por pagar.
- Comparación y aprobación de cotizaciones.
- Evaluación o calificación de Proveedores.
- Renovaciones y notificaciones automáticas.
- Gestión documental avanzada de contratos.
- Implementación completa de los módulos de Licencias y Garantías.

## Estado de implementación

El módulo quedó implementado con persistencia Supabase, navegación, formularios, Expediente, contactos, productos y servicios, relaciones operativas, permisos y retiro incremental del catálogo demostrativo.

La validación autenticada confirmó alta, consulta, edición, búsqueda, filtros, contacto principal, licencia/suscripción, desactivación, reactivación e integración con el formulario de Activos. Los registros temporales de prueba fueron retirados al finalizar.
