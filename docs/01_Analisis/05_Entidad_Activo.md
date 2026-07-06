# Entidad: Activo TI

## Objetivo

Representar cualquier activo tecnológico administrado por el área de Tecnologías de la Información durante todo su ciclo de vida.

Un activo puede ser un equipo de cómputo, una impresora, un monitor, un switch, un UPS, un teléfono IP, un servidor o cualquier otro recurso tecnológico.

Toda la información del sistema girará alrededor del Activo TI.

---

# Tipos de Activos

El sistema deberá permitir administrar los siguientes tipos de activos:

- Equipo de cómputo
- Laptop
- Mini PC
- Servidor
- Impresora
- Monitor
- Switch
- Router
- Firewall
- Access Point
- UPS / No Break
- Teléfono IP
- Tablet
- Celular
- Scanner
- Otro

---

# Información General

| Campo | Obligatorio |
|---------|-------------|
| Número de inventario | ✅ |
| Tipo de activo | ✅ |
| Marca | ✅ |
| Modelo | ✅ |
| Número de serie | ✅ |
| Estado | ✅ |
| Ubicación | ✅ |

---

# Información Técnica

Dependiendo del tipo de activo, el sistema podrá almacenar información específica.

Ejemplos:

## Equipo de cómputo

- Procesador
- Memoria RAM
- Disco
- Sistema Operativo

## Impresora

- Tecnología (Láser, Tinta, Térmica)
- Modelo
- Dirección IP
- Contador de impresiones

## Switch

- Número de puertos
- Velocidad
- Dirección IP
- Firmware

## UPS

- Capacidad
- Autonomía
- Fecha de cambio de baterías

Cada tipo de activo podrá tener atributos específicos sin afectar la estructura general del sistema.

---

# Estado del Activo

Estados permitidos:

- Recepción
- Registrado
- En preparación
- Disponible
- Asignado
- En mantenimiento
- En reasignación
- En cambio
- Baja

---

# Relaciones

Un Activo podrá relacionarse con:

- Un usuario responsable
- Un área
- Una ubicación
- Un proveedor
- Una garantía
- Uno o varios documentos
- Fotografías
- Licencias (cuando aplique)
- Historial de movimientos

---

# Archivos asociados

Cada activo podrá almacenar:

- Factura
- Garantía
- Manual
- Fotografías
- Acta de entrega
- Evidencias de mantenimiento
- Otros documentos

---

# Historial

Todo activo generará automáticamente un historial.

Cada movimiento registrará:

- Fecha
- Hora
- Usuario que realizó la acción
- Tipo de movimiento
- Observaciones

El historial nunca podrá modificarse manualmente.

---

# Principios

- Todo activo debe tener un número de inventario único.
- Todo activo debe conservar su historial completo.
- Un activo nunca perderá información histórica.
- Todo cambio de estado generará un movimiento.
- Toda asignación será registrada.
- Todo mantenimiento será registrado.
- Todo documento quedará asociado al activo correspondiente.

---

# Visión

El Activo TI será la entidad central de DIMESA IT Portal.

Los demás módulos (Licencias, Mantenimientos, Credenciales, Documentos, Proveedores y Dashboard) se relacionarán con los Activos TI para mantener una operación centralizada y trazable.

## Atributos específicos

Además de la información general, cada tipo de activo podrá almacenar información técnica propia.

Ejemplos:

### Equipo de cómputo

- Procesador
- RAM
- Disco
- Sistema Operativo

### Impresora

- Tecnología
- Dirección IP
- Contador de impresiones

### UPS

- Capacidad
- Fecha de cambio de baterías

### Switch

- Número de puertos
- Firmware
- Dirección IP