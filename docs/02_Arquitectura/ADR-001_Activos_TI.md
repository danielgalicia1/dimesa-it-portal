# ADR-001 - Gestión de Activos TI

## Estado

Aceptado

## Fecha

(Fecha actual)

## Contexto

Inicialmente el proyecto contemplaba únicamente la administración de equipos de cómputo.

Durante el análisis del negocio se identificó que el área de TI administra muchos más recursos tecnológicos.

Ejemplos:

- Equipos de cómputo
- Impresoras
- Monitores
- UPS
- Switches
- Routers
- Firewalls
- Access Points
- Teléfonos IP
- Tablets
- Celulares
- Servidores

Todos estos activos comparten procesos similares:

- Alta
- Asignación
- Mantenimiento
- Reasignación
- Baja

## Decisión

El sistema administrará Activos TI.

"Equipo" será únicamente un tipo de activo.

## Consecuencias

Positivas

- Mayor escalabilidad.
- Menor duplicación de código.
- Un único historial.
- Un único flujo de mantenimiento.
- Reportes unificados.

Negativas

- Mayor análisis inicial.
- Algunas pantallas requerirán adaptarse según el tipo de activo.

## Justificación

Esta decisión permitirá que DIMESA IT Portal pueda crecer sin necesidad de crear módulos independientes para cada tipo de activo.