# Módulo: Inventario

## Objetivo

Administrar el ciclo de vida completo de todos los equipos tecnológicos de DIMESA.

Este módulo permitirá conocer en todo momento:

- Dónde se encuentra un equipo.
- Quién es el usuario responsable.
- Su estado actual.
- Su historial.
- Sus mantenimientos.
- Sus características técnicas.

---

# Ciclo de vida del equipo

Todo equipo seguirá el siguiente proceso:

1. Recepción
2. Registro
3. Preparación
4. Disponible
5. Asignación personal o puesta en operación
6. Uso
7. Mantenimiento
8. Reasignación
9. Baja

---

# Estados del equipo

| Estado | Descripción |
|---------|-------------|
| Disponible | Equipo listo para asignarse. |
| Asignado | Equipo actualmente utilizado por un colaborador. |
| En operación | Activo compartido o de infraestructura activo en una Ubicación y Área, sin usuario individual. |
| En reparación | Equipo enviado a mantenimiento interno o externo. |
| En reasignación | Equipo recuperado y en preparación para un nuevo usuario. |
| En cambio | Equipo que será reemplazado por otro. |
| Baja | Equipo retirado definitivamente del inventario. |

---

# Información obligatoria

## Identificación

- Número de inventario
- Número de serie
- Marca
- Modelo

## Hardware

- Procesador
- Memoria RAM
- Disco duro
- Sistema Operativo

## Asignación

- Usuario
- Área
- Fecha de asignación
- Responsable TI

## Operación sin usuario individual

- Ubicación
- Área responsable
- Observaciones operativas

---

# Acciones disponibles

- Registrar equipo
- Editar información
- Asignar equipo
- Poner en operación un activo compartido o de infraestructura
- Actualizar su Ubicación o Área operativa
- Retirar un activo de operación
- Reasignar equipo
- Enviar a mantenimiento
- Registrar regreso de mantenimiento
- Dar de baja

---

# Historial

Cada acción realizada sobre un equipo generará automáticamente un evento en su historial.

Ejemplos:

- Equipo registrado
- Office instalado
- Bitdefender instalado
- AnyDesk instalado
- RDP configurado
- Equipo asignado
- Equipo puesto en operación
- Ubicación operativa actualizada
- Equipo retirado de operación
- Equipo enviado a mantenimiento
- Cambio de disco duro
- Equipo reasignado
- Equipo dado de baja

El historial nunca deberá eliminar información.
Cada evento conservará:

- Fecha
- Hora
- Usuario que realizó la acción
- Descripción
