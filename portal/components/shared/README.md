# Shared Components

Esta carpeta contiene composiciones reutilizables entre varios módulos que no pertenecen a una entidad ni son primitivas visuales.

Reglas:

- No incluir lógica de negocio.
- No acceder directamente a providers, servicios o datos mock.
- Crear un componente aquí únicamente cuando tenga reutilización demostrada entre features.
- Mantener las primitivas visuales en `components/ui` y los Expedientes genéricos en `components/entities`.
