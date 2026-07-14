# ADR-003 - Plataforma de Datos Supabase

## Estado

Aceptado

## Fecha

13 de julio de 2026

## Contexto

DIMESA IT Portal necesita sustituir los datos simulados por una plataforma de datos persistente que pueda utilizarse de forma transversal por todos los módulos. El primer flujo vertical será Activos TI y deberá soportar autenticación, autorización, datos relacionales, Historial inmutable y archivos privados.

La arquitectura existente ya separa presentación, Features, Providers, Hooks y Services. La nueva plataforma debe integrarse en la frontera de Services sin permitir que los componentes accedan directamente a la base de datos.

## Decisión

Se utilizará **Supabase** como plataforma de datos oficial de DIMESA IT Portal:

- PostgreSQL como base de datos relacional.
- Supabase Auth para identificar usuarios del portal.
- Row Level Security para autorización en profundidad.
- Supabase Storage para documentos y evidencias privadas.
- Migraciones SQL y seeds versionados dentro de `portal/supabase`.
- `@supabase/ssr` para sesiones basadas en cookies en Next.js App Router.
- `@supabase/supabase-js` como cliente oficial.
- Zod para validar entradas antes de ejecutar mutaciones.

El flujo de datos de lectura será:

```text
Página/Feature -> Service -> Cliente Supabase -> PostgreSQL
```

El flujo de mutación será:

```text
Formulario -> Server Action -> Schema Zod -> Service/RPC -> PostgreSQL
```

Cada Server Action verificará autenticación y autorización. Las políticas RLS seguirán siendo la última frontera de seguridad.

## Modelo inicial compartido

La primera migración incluirá las entidades transversales necesarias para Activos TI y futuros módulos:

- Perfiles y roles del portal.
- Personas, áreas y ubicaciones.
- Proveedores.
- Tipos y perfiles técnicos de Activo TI.
- Activos TI.
- Asignaciones.
- Mantenimientos.
- Historial inmutable.
- Bucket privado para futuros documentos y evidencias.

## Reglas

- Ninguna clave de servicio se expondrá al navegador ni se almacenará en Git.
- Las tablas del esquema expuesto tendrán RLS habilitado.
- El Historial no permitirá actualización ni eliminación.
- Las fechas y horas operativas se almacenarán como `timestamptz`.
- El número de inventario será único.
- El primer usuario registrado podrá inicializarse como administrador; los siguientes usuarios recibirán el rol de consulta hasta ser autorizados.
- El esquema físico se modificará únicamente mediante migraciones versionadas.

## Consecuencias

### Positivas

- Una plataforma común para datos, autenticación y archivos.
- Contratos relacionales y trazabilidad desde el primer flujo funcional.
- Desarrollo local reproducible y despliegue posterior a Supabase Cloud.
- Autorización protegida tanto en aplicación como en base de datos.

### Consideraciones

- El entorno local completo requiere Docker y Supabase CLI.
- La disponibilidad del portal dependerá de la instancia Supabase utilizada por cada ambiente.
- Los cambios de esquema requerirán migración, validación y actualización de tipos TypeScript.

## Alcance autorizado de Sprint 7.8

- Alta, listado, búsqueda, filtros, consulta y edición de Activos TI.
- Asignación, devolución, apertura y cierre de mantenimiento.
- Historial automático e inmutable.
- Autenticación y roles mínimos para operar el flujo de forma segura.
- Modelado inicial de las secciones restantes del Expediente, cuya interfaz detallada se implementará en Sprint posteriores.

