# Módulo: Dashboard

## Objetivo

Mostrar en una sola pantalla el estado operativo actual del área de Tecnologías de la Información para facilitar la toma de decisiones y priorizar las actividades del día.

## Alcance del Sprint 8

- Sustitución completa de las cifras y eventos simulados del Dashboard V1.
- Consultas de solo lectura a Supabase mediante `dashboard.service.ts`.
- Resumen ejecutivo de Activos TI vigentes, pendientes operativos y activos en uso.
- Indicadores por estado de inventario y total de Usuarios asignables activos.
- Alertas derivadas de mantenimiento e inventario.
- Actividad reciente obtenida del Historial inmutable de Activos TI.
- Accesos rápidos únicamente a procesos ya implementados.
- Estados controlados de carga, ausencia de datos y error de consulta.

La tarjeta de estado del proyecto se mantiene sincronizada con el último cierre y, desde Sprint 9, identifica la carga masiva de Usuarios como completada.

## Indicadores

### Resumen ejecutivo

- Activos vigentes, excluyendo bajas archivadas.
- Pendientes operativos: Activos registrados o en mantenimiento.
- Activos en uso operativo: asignados a una persona o colocados en operación.

### Estadísticas rápidas

- Disponibles.
- Asignados.
- En operación.
- En mantenimiento.
- Usuarios asignables activos.

## Alertas prioritarias

El Dashboard genera alertas únicamente a partir de reglas y datos existentes:

- Mantenimientos abiertos o en proceso.
- Mantenimientos cuya fecha esperada de regreso ya venció.
- Próximos mantenimientos programados dentro de los siguientes 30 días.
- Activos registrados pendientes de asignación o puesta en operación.

Cuando no existe ninguna condición pendiente, el módulo presenta un estado vacío saludable.

## Actividad reciente

La sección muestra los ocho movimientos más recientes de `asset_history` con:

- Descripción del evento.
- Código del Activo TI.
- Usuario responsable o Sistema.
- Fecha y hora.

## Accesos rápidos

- Registrar Activo TI.
- Consultar Activos TI.
- Registrar Usuario asignable.
- Consultar Usuarios asignables.

El mantenimiento continúa registrándose desde el Expediente del Activo para conservar su contexto e Historial.

## Arquitectura

- `app/page.tsx` conserva la composición delgada de la ruta y el límite de `Suspense`.
- `services/dashboard.service.ts` centraliza las consultas paralelas de solo lectura.
- `types/dashboard.ts` define el contrato de métricas, alertas y actividad.
- `features/dashboard/Dashboard.tsx` compone la presentación mediante el Design System compartido.
- `features/dashboard/DashboardLoading.tsx` presenta el estado de carga.
- Las consultas respetan la sesión y las políticas Row Level Security existentes.

## Fuera del alcance

- Licencias.
- Credenciales.
- Consumibles.
- Proveedores como módulo independiente.
- Notificaciones automáticas.
- Query Engine.
- Gráficas analíticas avanzadas.
- Escritura de datos desde el Dashboard.
- Nuevas tablas o migraciones.

## Estado

- **Sprint:** 8 - Dashboard Operativo Real.
- **Estado:** Completado.
- **Fecha de cierre:** 20 de julio de 2026.
