# Ciclo de Vida del Activo

## Objetivo

Definir las etapas por las que pasa un activo tecnológico desde que es recibido por el área de TI hasta que es dado de baja.

Este documento servirá como base para definir las reglas de negocio, automatizaciones y cambios de estado dentro de DIMESA IT Portal.

---

# Flujo General

Recepción
↓
Registro
↓
Preparación
↓
Disponible
↓
Asignado o En operación
↓
(Dependiendo del caso)
    ├── Mantenimiento
    ├── Cambio
    ├── Reasignación
    └── Baja

---

# Etapas

## 1. Recepción

### Descripción

El activo llega al área de TI.

### Acciones

- Verificar estado físico.
- Revisar accesorios incluidos.
- Confirmar modelo y número de serie.
- Registrar factura (si aplica).

### Estado

Recepción

---

## 2. Registro

### Descripción

El activo se registra dentro del sistema.

### Información mínima

- Número de inventario.
- Número de serie.
- Marca.
- Modelo.
- Tipo de activo.

### Estado

Registrado

---

## 3. Preparación

### Descripción

El activo se configura antes de ser entregado.

### Checklist inicial (Equipos de cómputo)

- Instalar Office.
- Instalar Bitdefender.
- Instalar AnyDesk.
- Configurar RDP.
- Configurar Windows.
- Cambiar nombre del equipo.
- Ejecutar Windows Update.
- Verificar funcionamiento.

### Resultado

Cuando el checklist esté completo, el activo cambiará automáticamente al estado:

Disponible.

---

## 4. Disponible

### Descripción

El activo está listo para asignarse.

### Acciones permitidas

- Asignar.
- Poner en operación sin usuario individual.
- Enviar a mantenimiento.
- Dar de baja.

---

## 5. En operación

### Descripción

El activo presta servicio de forma compartida o como parte de la infraestructura y no tiene un usuario individual asignado. Aplica, por ejemplo, a copiadoras, equipos de red y dispositivos instalados en un área.

### Información obligatoria

- Ubicación.
- Área responsable.
- Responsable TI que registra el movimiento.

### Acciones permitidas

- Actualizar Ubicación o Área.
- Enviar a mantenimiento.
- Retirar de operación y dejar Disponible.
- Dar de baja.

---

## 6. Asignado

### Descripción

El activo tiene un responsable.

### Información obligatoria

- Usuario.
- Área.
- Fecha de asignación.
- Responsable TI.

### Acciones permitidas

- Reasignar.
- Enviar a mantenimiento.
- Cambio de equipo.
- Baja.

---

## 7. En mantenimiento

### Descripción

El activo fue enviado a mantenimiento.

### Información requerida

- Fecha.
- Motivo.
- Proveedor.
- Diagnóstico.
- Fecha de regreso.

### Resultado

Al regresar podrá quedar:

- Disponible.
- Asignado.
- En operación, cuando ese era su estado antes del mantenimiento.

---

## 8. Reasignación

### Descripción

El activo fue recuperado para entregarse a otro colaborador.

### Acciones

- Respaldo (si aplica).
- Formateo.
- Preparación.
- Actualización.
- Nueva asignación.

---

## 9. Cambio

### Descripción

El activo será sustituido por otro.

Este proceso normalmente ocurre cuando el usuario recibe un equipo diferente.

---

## 10. Baja

### Descripción

El activo deja de formar parte del inventario operativo.

### Motivos

- Obsolescencia.
- Daño irreparable.
- Robo.
- Venta.
- Donación.

Una vez en estado Baja, el activo no podrá volver a asignarse.

---

# Reglas generales

- Todo cambio de estado genera un evento en el historial.
- `Asignado` requiere un usuario individual; `En operación` requiere Ubicación y Área y no admite una asignación personal vigente.
- Ningún activo puede omitir etapas obligatorias.
- Todo movimiento registra:
  - Fecha.
  - Hora.
  - Usuario que realizó la acción.
  - Observaciones.

---

# Objetivo del ciclo de vida

Estandarizar el tratamiento de todos los activos tecnológicos administrados por el área de TI y evitar que los procesos dependan del conocimiento de una sola persona.
