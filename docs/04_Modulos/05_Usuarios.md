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

## Estado

- **Sprint:** 7.9 - Operaciones de Inventario y Usuarios.
- **Estado:** Completado.
- **Fecha:** 14 de julio de 2026.
