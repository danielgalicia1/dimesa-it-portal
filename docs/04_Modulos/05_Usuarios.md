# Módulo de Usuarios

## Objetivo

Administrar a las personas que pueden recibir Activos TI y conservar su relación con asignaciones actuales e históricas.

## Alcance del Sprint 7.9

- Listado persistente en `/users`.
- Búsqueda por nombre, número de empleado, correo o área.
- Filtro por usuarios activos e inactivos.
- Alta en `/users/new`.
- Edición en `/users/[id]/edit`.
- Desactivación y reactivación sin eliminación física.
- Uso exclusivo de usuarios activos en nuevas asignaciones de Activos TI.

## Diferencia entre Usuarios y cuentas del portal

Los Usuarios del módulo representan personas asignables y se almacenan en `people`. Las cuentas que inician sesión, sus roles y permisos se almacenan en `auth.users` y `profiles`.

Este Sprint no incorpora administración de contraseñas, altas de cuentas de acceso ni cambios de roles.

El entorno local conserva a **Nestor** como cuenta inicial con rol `superadmin`. Este rol tiene acceso operativo completo y es distinto de los Usuarios asignables del catálogo.

## Datos administrados

| Campo | Obligatorio | Regla |
|---|---:|---|
| Nombre completo | Sí | Mínimo 3 caracteres. |
| Número de empleado | No | Único cuando se registra. |
| Correo electrónico | No | Formato válido y único cuando se registra. |
| Área | No | Catálogo organizacional activo. |
| Ubicación habitual | No | Catálogo de ubicaciones activo. |
| Estado | Sí | Activo o inactivo. |

## Catálogos operativos

### Áreas

Sistemas, Pintura, Solvente, Ventas, Contraloría, Legal, Tráfico, Cobranza, Contabilidad, Dirección y Facturación.

### Ubicaciones

Administración, Pintura, Solvente, Remisión y Sistemas.

## Reglas funcionales

- Un usuario inactivo no aparecerá como candidato para nuevas asignaciones.
- La desactivación no modifica ni elimina asignaciones anteriores.
- Un usuario puede reactivarse cuando vuelva a ser necesario.
- La escritura requiere un perfil operativo del portal; los perfiles de consulta solo pueden leer.
- El Historial del Activo conserva la referencia estable de cada asignación.

## Alcance del Sprint 9

Sprint 9 incorpora la carga masiva de Usuarios asignables desde `/users/import` mediante archivos CSV compatibles con Excel.

### Flujo

1. Descargar la plantilla oficial UTF-8.
2. Completar hasta 500 filas utilizando coma o punto y coma como separador.
3. Seleccionar el archivo y generar una vista previa sin guardar datos.
4. Revisar filas válidas, duplicadas y con error.
5. Confirmar explícitamente cuando todas las filas sean válidas.
6. Registrar el lote completo y actualizar Usuarios y Dashboard.

### Columnas de importación

| Columna | Obligatoria | Regla |
|---|---:|---|
| `numero_empleado` | Sí | Único dentro del archivo y del portal; máximo 50 caracteres. |
| `nombre_completo` | Sí | Entre 3 y 160 caracteres. |
| `correo` | No | Formato válido y único dentro del archivo y del portal. |
| `area` | No | Coincidencia exacta con un Área activa. |
| `ubicacion` | No | Coincidencia exacta con una Ubicación activa. |

### Seguridad y atomicidad

- La vista previa vuelve a validarse en el servidor al confirmar.
- Solo `superadmin`, `administrator`, `it_manager` e `it_technician` pueden importar.
- La función `import_people_batch` registra todos los Usuarios y el lote en una sola transacción.
- Si una fila deja de ser válida, no se registra ninguna.
- Los Usuarios importados quedan activos y no sobrescriben registros existentes.
- La carga no crea ni modifica cuentas de acceso, contraseñas, roles o perfiles.

### Trazabilidad

Cada confirmación crea un registro en `user_import_batches` con archivo, huella SHA-256, perfil responsable, fecha y totales. `user_import_batch_items` conserva los identificadores y valores resueltos de cada fila importada.

### Fuera de alcance

- Archivos `.xlsx` nativos.
- Actualización, desactivación o reactivación masiva.
- Creación de cuentas de acceso o asignación de roles.
- Coincidencias aproximadas de catálogos.
- Reversión automática de lotes desde la interfaz.

## Estado

- **Sprint:** 7.9 - Operaciones de Inventario y Usuarios.
- **Extensión:** Sprint 9 - Carga Masiva de Usuarios Asignables.
- **Estado:** Completado.
- **Última actualización:** 20 de julio de 2026.
