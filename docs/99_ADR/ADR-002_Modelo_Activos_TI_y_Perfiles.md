# ADR-002 – Modelo de Activos TI y Perfiles de Activo

## Estado

Aceptado

---

## Fecha

(Fecha de creación)

---

## Contexto

Durante el análisis inicial del proyecto se identificó que el área de TI administra distintos tipos de recursos tecnológicos, entre ellos:

- Equipos de escritorio
- Laptops
- Servidores
- Impresoras
- Monitores
- Switches
- Routers
- Firewalls
- UPS
- Teléfonos IP
- Tablets
- Celulares

Inicialmente se contempló una entidad denominada "Equipo", sin embargo, este enfoque limitaba la administración únicamente a computadoras y obligaba a crear entidades independientes para cada tipo de dispositivo.

---

## Problema

Cada tipo de activo posee información técnica diferente.

Ejemplos:

Un equipo de cómputo requiere:

- Procesador
- Memoria RAM
- Disco
- Sistema Operativo

Mientras que una impresora requiere:

- Tecnología
- Dirección IP
- Contador de impresiones

Y un UPS requiere:

- Capacidad
- Autonomía
- Fecha de cambio de baterías

Intentar almacenar toda esta información dentro de una única estructura produciría una entidad con numerosos campos que no aplicarían a todos los activos.

---

## Decisión

El sistema utilizará una única entidad denominada:

**Activo TI**

Esta entidad almacenará únicamente la información común para todos los activos.

La información técnica específica dependerá del tipo de activo mediante perfiles especializados.

---

## Modelo Conceptual

Activo TI

↓

Tipo de Activo

↓

- Equipo de cómputo
- Laptop
- Servidor
- Impresora
- Monitor
- Switch
- Router
- Firewall
- UPS
- Teléfono IP
- Otro

Cada tipo podrá definir atributos específicos sin modificar la estructura base del sistema.

---

## Consecuencias

### Beneficios

- Modelo de datos escalable.
- Evita duplicar entidades.
- Facilita agregar nuevos tipos de activos.
- Reduce complejidad.
- Permite reutilizar procesos como asignaciones, mantenimientos e historial.

### Consideraciones

La interfaz deberá mostrar únicamente los campos correspondientes al tipo de activo seleccionado.

Los formularios serán dinámicos.

---

## Impacto

Esta decisión afecta:

- Modelo de datos.
- Formularios.
- Validaciones.
- Dashboard.
- Reportes.
- Historial.
- API.
- Base de datos.

---

## Documentación relacionada

- 05_Entidad_Activo.md
- 06_Ciclo_de_Vida_Activo.md
- 03_Inventario.md

## Estado de implementación

- [x] Documentado
- [ ] Implementado en Frontend
- [ ] Implementado en Backend
- [ ] Implementado en Base de Datos

## Motivo de la decisión

Esta decisión busca favorecer la escalabilidad del sistema y evitar que la incorporación de nuevos tipos de activos requiera modificar la arquitectura principal de DIMESA IT Portal.