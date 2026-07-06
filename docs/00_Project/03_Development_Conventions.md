# Convenciones de Desarrollo

## Objetivo

Este documento define los estándares de organización, nomenclatura y desarrollo utilizados en DIMESA IT Portal.

Su propósito es mantener un código consistente, facilitar el mantenimiento del sistema y asegurar que cualquier desarrollador pueda incorporarse al proyecto sin afectar la arquitectura existente.

---

# Principios

Todo desarrollo deberá cumplir los siguientes principios:

- Simplicidad antes que complejidad.
- Código reutilizable.
- Componentes desacoplados.
- Documentación antes de implementación.
- Todo cambio importante deberá documentarse mediante un ADR.
- No crear archivos o carpetas sin un propósito definido.

---

# Flujo de Desarrollo

Cada funcionalidad seguirá el siguiente proceso:

1. Análisis del problema.
2. Definición de reglas de negocio.
3. Modelado de entidades.
4. Diseño del flujo del proceso.
5. Diseño de interfaz.
6. Implementación.
7. Validación.
8. Documentación.
9. Commit.

Nunca se implementará una funcionalidad sin contar previamente con su análisis.

---

# Convenciones de Carpetas

## app/

Contiene las páginas y layouts del proyecto utilizando App Router de Next.js.

---

## components/

Componentes reutilizables del sistema.

### common/

Componentes genéricos.

### ui/

Componentes visuales reutilizables.

### layout/

Componentes del layout principal.

---

## features/

Cada módulo funcional tendrá su propia carpeta independiente.

Ejemplo:

- dashboard
- assets
- licenses
- providers
- maintenance
- credentials

Cada módulo deberá ser autocontenible.

---

## services/

Servicios para comunicación con APIs o base de datos.

---

## hooks/

Hooks personalizados.

---

## types/

Interfaces y tipos de TypeScript.

---

## constants/

Constantes globales.

Ejemplos:

- Estados
- Roles
- Permisos
- Tipos de activos
- Rutas

No deberá contener lógica de negocio.

---

## config/

Configuraciones globales del sistema.

Ejemplos:

- Configuración del portal.
- Navegación.
- Configuración de módulos.

No almacenar credenciales.

---

## utils/

Funciones auxiliares reutilizables.

---

# Convenciones de Nombres

## Componentes

PascalCase.

Ejemplos:

AppCard.tsx

InventoryTable.tsx

ProviderForm.tsx

---

## Hooks

camelCase.

Ejemplos:

useAssets.ts

useDashboard.ts

---

## Constantes

kebab-case.

Ejemplos:

asset-status.ts

equipment-types.ts

roles.ts

---

## Configuración

kebab-case.

Ejemplos:

navigation.ts

modules.ts

app.ts

---

## Features

Siempre en minúsculas.

Ejemplos:

dashboard

assets

providers

licenses

maintenance

---

## Documentación

Todos los documentos utilizarán numeración para mantener el orden.

Ejemplo:

00_Project_Charter.md

01_Vision.md

02_Roadmap.md

---

# Convenciones de Commits

Se utilizará Conventional Commits.

Ejemplos:

feat:

Nueva funcionalidad.

fix:

Corrección de errores.

docs:

Cambios únicamente en documentación.

refactor:

Reestructuración sin cambiar comportamiento.

style:

Cambios de formato.

chore:

Tareas de mantenimiento.

---

# Reglas para Codex

Antes de implementar código deberá:

- Revisar la documentación relacionada.
- Respetar la arquitectura existente.
- Reutilizar componentes antes de crear nuevos.
- No duplicar lógica.
- No modificar archivos fuera del alcance solicitado.
- Mantener TypeScript tipado.
- Validar que el proyecto compile correctamente.
- Ejecutar lint cuando finalice la implementación.

---

# Arquitectura del Proyecto

La documentación representa la fuente de verdad del sistema.

El código deberá reflejar lo documentado.

Cuando exista una modificación importante en la arquitectura, deberá actualizarse primero la documentación y posteriormente el código.

---

# Filosofía del Proyecto

DIMESA IT Portal no busca únicamente administrar información.

Busca estandarizar los procesos del área de Tecnologías de la Información para que el conocimiento permanezca dentro de la organización, independientemente de las personas que integren el equipo.