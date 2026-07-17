# Arquitectura Oficial de DIMESA IT Portal

## Objetivo

Definir la estructura oficial del proyecto, los límites de responsabilidad y las reglas de dependencia que deberán respetar los siguientes Sprint.

La arquitectura combina organización por Features para el negocio, componentes compartidos para presentación y un framework genérico de entidades para construir Expedientes sin duplicación.

## Estructura del proyecto

```text
portal/
├── app/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── entities/
│   ├── expedient/
│   └── shared/
├── features/
├── providers/
├── hooks/
├── services/
├── types/
├── schemas/
├── database/
│   └── seed/
├── supabase/
│   ├── migrations/
│   ├── config.toml
│   └── seed.sql
├── config/
├── constants/
├── lib/
└── public/

docs/
```

`components/expedient` se conserva como capa de compatibilidad para los componentes creados antes del framework de entidades. Las nuevas implementaciones genéricas deberán vivir en `components/entities`.

## Responsabilidad de cada carpeta

### `portal/app`

Define rutas, páginas y layouts mediante Next.js App Router. Las páginas deben ser delgadas: resuelven parámetros de ruta y componen Providers con la Feature correspondiente.

No debe contener lógica de negocio, mocks ni componentes complejos.

### `portal/components/ui`

Contiene primitivas visuales reutilizables e independientes del dominio, como `Card`, `Button`, `StatusBadge`, estados visuales, encabezados y grillas informativas.

No puede depender de Features, Providers, Services ni entidades de negocio.

### `portal/components/layout`

Contiene la estructura visual global del portal, actualmente `AppLayout` y `Sidebar`.

La navegación principal se administra únicamente dentro de esta capa o mediante una futura configuración global explícita.

### `portal/components/entities`

Contiene el framework genérico para construir Expedientes de cualquier entidad:

- `EntityExpedient`: composición general del expediente.
- `EntityHeader`: identidad y resumen de la entidad.
- `EntityNavigation`: navegación interna entre secciones.
- `EntitySection`: sección estándar del expediente.
- `EntityTimeline`: representación cronológica genérica.
- `EntityDocuments`: contenedor de documentos de una entidad.
- `EntityRelations`: contenedor de relaciones de una entidad.

Estos componentes reciben contenido por props y no conocen Activos, Proveedores, Licencias ni otras entidades concretas.

### `portal/components/expedient`

Capa de compatibilidad y especializaciones del Expediente del Activo. Cuando exista un equivalente genérico, deberá delegar en `components/entities` en lugar de repetir su implementación.

### `portal/components/shared`

Composiciones reutilizables entre varias Features que no son primitivas visuales ni pertenecen a una entidad específica.

Un componente solo debe agregarse aquí cuando su reutilización entre módulos esté demostrada.

### `portal/features`

Contiene los módulos de negocio. Cada Feature agrupa composición de interfaz, configuración local y mocks temporales propios del módulo.

Ejemplos actuales:

- `features/dashboard`
- `features/assets`
- `features/users`

Una Feature puede consumir componentes, hooks y tipos globales. No debe ser importada por `components/ui` ni por otra Feature salvo que exista una decisión arquitectónica documentada.

### `portal/providers`

Contiene Providers de React Context que coordinan el estado de un dominio. Los Providers consumen Services y exponen datos mediante Custom Hooks.

### `portal/hooks`

Contiene hooks compartidos o hooks públicos asociados con Providers. Los hooks encapsulan el acceso al contexto y sus reglas de consumo.

### `portal/services`

Define la frontera de acceso a datos. Desde Sprint 7.8 consume Supabase/PostgreSQL mediante clientes de servidor. Una futura API REST o Query Engine deberá conservar esta frontera sin cambiar los consumidores visuales.

Los componentes no deben importar fuentes de datos directamente.

### `portal/types`

Contiene contratos TypeScript compartidos entre capas. Los tipos locales que solo utiliza una Feature pueden permanecer dentro de ella.

### `portal/schemas`

Reservada para esquemas compartidos de validación de entradas, formularios y contratos externos. No contiene lógica de negocio ni componentes.

### `portal/database/seed`

Se conserva como referencia de compatibilidad. Los seeds ejecutables de Supabase viven en `portal/supabase/seed.sql`, permanecen separados de los datos de interfaz y nunca incluyen secretos.

### `portal/supabase`

Contiene la infraestructura ejecutable de la plataforma de datos: configuración local, migraciones SQL y seeds reproducibles. Es la fuente de verdad del esquema PostgreSQL y no contiene credenciales.

Las migraciones habilitan Row Level Security y definen las políticas de acceso. Los tipos TypeScript derivados del esquema viven en `portal/types/database.ts`.

### `portal/config`

Configuración global del portal. No debe contener credenciales.

### `portal/constants`

Constantes globales sin lógica de negocio.

### `portal/lib`

Utilidades técnicas reutilizables y sin dependencia de Features.

### `portal/public`

Activos estáticos públicos.

### `docs`

Fuente de verdad funcional y arquitectónica. Las decisiones importantes deberán documentarse antes o junto con su implementación.

## Reglas de dependencia

```text
app
 ├── providers
 └── features
      ├── components/entities
      ├── components/shared
      ├── components/ui
      └── hooks

hooks ──> providers
providers ──> services ──> fuente de datos
services ──> types

components/entities ──> components/ui
components/shared ──> components/ui
components/ui ──> lib
```

Dependencias prohibidas:

- `components/ui` hacia Features, Providers o Services.
- Componentes hacia mocks o base de datos.
- Features hacia archivos internos de otra Feature.
- Services hacia componentes visuales.
- Providers hacia componentes de presentación.

## Flujo de datos

El flujo oficial es unidireccional:

```text
Supabase/PostgreSQL
        ↓
Service
        ↓
Provider
        ↓
Custom Hook
        ↓
Feature
        ↓
Componentes de presentación
```

Ejemplo actual:

```text
asset.service.ts
        ↓
AssetProvider.tsx
        ↓
useAssets.ts
        ↓
Assets / AssetExpedient
        ↓
Design System / Entity Framework
```

## Organización por Features

Cada Feature deberá:

1. Tener un objetivo funcional único.
2. Mantener su composición de pantalla dentro de `features/<nombre>`.
3. Consumir datos mediante hooks o servicios autorizados.
4. Mantener configuración y mocks específicos dentro de la Feature.
5. Extraer patrones reutilizables únicamente cuando exista más de un consumidor o una especificación común.
6. Evitar exportar detalles internos innecesarios.

La carpeta de una Feature puede contener:

```text
features/<nombre>/
├── <Feature>.tsx
├── mock-data.ts
├── configuración-local.ts
└── componentes-locales.tsx
```

No se crearán subcarpetas o archivos sin una necesidad real.

## Organización por Shared Components

La ubicación de un componente se decide en este orden:

1. Si es una primitiva visual sin dominio: `components/ui`.
2. Si forma parte del contrato genérico de una entidad: `components/entities`.
3. Si es una composición reutilizada por varias Features: `components/shared`.
4. Si es exclusiva de una Feature: dentro de `features/<nombre>`.
5. Si es un adaptador heredado del Expediente: `components/expedient` delegando a `entities`.

## Convenciones de nombres

| Elemento | Convención | Ejemplo |
|---|---|---|
| Componentes | PascalCase | `EntityHeader.tsx` |
| Hooks | camelCase con prefijo `use` | `useAssets.ts` |
| Services | kebab-case con sufijo `.service` | `asset.service.ts` |
| Tipos globales | kebab-case | `asset.ts` |
| Features | minúsculas | `features/assets` |
| Configuración local | kebab-case | `expedient-sections.ts` |
| Carpetas de arquitectura | minúsculas | `components/layout` |
| Documentación | Nombre explícito y ordenado | `01_Design_System.md` |

El código se escribe en inglés. La interfaz y la documentación se escriben en Español (México).

## Criterios de consolidación

- No crear dos componentes con la misma responsabilidad.
- Mantener adaptadores solo cuando eviten romper consumidores existentes.
- Conectar la base de datos únicamente desde Services o Server Actions autorizadas y documentadas.
- No introducir librerías de estado o validación sin decisión documentada.
- Ejecutar ESLint, TypeScript y build antes de cerrar cada Sprint.
