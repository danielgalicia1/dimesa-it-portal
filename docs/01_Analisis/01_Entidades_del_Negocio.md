# Entidades del Negocio

## Objetivo

Identificar las entidades principales que conforman la operación del Departamento de Tecnologías de la Información y que serán administradas por DIMESA IT Portal.

---

# Entidades Principales

## 1. Usuario

Representa a cualquier persona autorizada para utilizar el sistema.

Ejemplos:

* Administrador TI
* Ingeniero TI
* Dirección

---

## 2. Activo Tecnológico

Representa cualquier recurso tecnológico administrado por el Departamento de TI.

Ejemplos:

* Computadora
* Laptop
* Servidor
* Impresora
* Switch
* UPS
* Access Point
* Monitor
* Tablet
* Teléfono IP

Información principal:

* Código DIMESA
* Nombre
* Marca
* Modelo
* Número de serie
* Procesador
* Memoria RAM
* Disco
* Sistema Operativo
* Usuario asignado
* Ubicación
* Estado
* Historial de mantenimiento

---

## 3. Ubicación

Representa el lugar físico donde se encuentra un activo.

Ejemplos:

* Planta
* Edificio
* Área
* Oficina
* Rack

---

## 4. Proveedor

Empresas o personas que suministran productos o servicios al Departamento de TI.

Ejemplos:

* Venta de equipo
* Servicios de impresión
* CCTV
* Infraestructura
* Software

---

## 5. Licencia

Representa cualquier licencia de software utilizada por la empresa.

Ejemplos:

* Microsoft 365
* Bitdefender
* Aspel
* Adobe
* AnyDesk

---

## 6. Documento

Información utilizada por el Departamento de TI.

Ejemplos:

* Manuales
* Procedimientos
* Diagramas
* Configuraciones
* Políticas

---

## 7. Credencial

Información utilizada para acceder a servicios tecnológicos.

Ejemplos:

* Usuarios administrativos
* Credenciales de servidores
* Equipos de red
* Plataformas
* Aplicaciones

---

## 8. Mantenimiento

Representa cualquier actividad preventiva o correctiva realizada sobre un activo.

Ejemplos:

* Preventivo
* Correctivo
* Cambio de disco
* Cambio de memoria
* Limpieza
* Actualización

---

# Relaciones Principales

Un Usuario puede tener asignados varios Activos Tecnológicos.

Un Activo pertenece a una Ubicación.

Un Activo puede tener varios Mantenimientos.

Un Activo puede estar relacionado con un Proveedor.

Una Licencia puede estar asociada a uno o varios Activos.

Un Documento puede estar relacionado con cualquier entidad del sistema.

Una Credencial puede estar relacionada con servidores, aplicaciones o infraestructura.

---

# Filosofía del Modelo

Toda la información del sistema deberá estar relacionada entre sí.

El objetivo es evitar información aislada y permitir una navegación natural entre los diferentes módulos de DIMESA IT Portal.
## 9. Proceso Operativo

Representa un conjunto de actividades estandarizadas que el Departamento de TI realiza de forma recurrente.

Ejemplos:

* Alta de equipo.
* Baja de equipo.
* Entrega de equipo.
* Instalación de software.
* Configuración de impresoras.
* Configuración de accesos RDP.
* Cambio de usuario.
* Mantenimiento preventivo.

Cada proceso podrá incluir:

* Objetivo.
* Responsable.
* Pasos a seguir.
* Checklist.
* Documentación relacionada.
* Tiempo estimado.
* Evidencias (opcional).
# Procesos Operativos

## Alta de Activos

Proceso mediante el cual un nuevo activo tecnológico es preparado y asignado para su operación.

Flujo actual:

1. Recepción del equipo.
2. Instalación de Microsoft Office.
3. Instalación de Bitdefender.
4. Instalación de AnyDesk.
5. Configuración de accesos RDP para servidores Aspel.
6. Asignación del equipo a un usuario.
7. Entrega al usuario.

---

## Baja de Activos

Proceso mediante el cual un activo deja de estar asignado a un usuario.

Flujo actual:

1. Recuperación del equipo.
2. Respaldo de información (cuando aplica).
3. Diagnóstico del estado del equipo.
4. Determinación de reutilización o baja definitiva.

### Si el equipo continúa siendo funcional

* Preparación para un nuevo usuario.
* Resguardo temporal.
* Cambio de estado a "Disponible".

### Si el equipo deja de ser funcional

* Registro del diagnóstico.
* Notificación al proveedor autorizado.
* Recolección del equipo.
* Cambio de estado a "Baja".

---

# Ciclo de Vida de un Activo

Nuevo

↓

Preparación

↓

Disponible

↓

Asignado

↓

Mantenimiento (si aplica)

↓

Disponible

↓

Asignado

↓

Baja
