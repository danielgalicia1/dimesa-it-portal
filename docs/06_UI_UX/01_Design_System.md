# Design System de DIMESA IT Portal

## Objetivo

Definir el conjunto oficial de componentes reutilizables para construir interfaces consistentes en DIMESA IT Portal sin duplicar estructura, estilos o estados visuales.

El Design System conserva la identidad visual oscura existente, utiliza las variables definidas en `app/globals.css` y mantiene separados los componentes generales de los componentes propios del Expediente.

## Principios

- Reutilizar antes de crear.
- Componer componentes pequeños en lugar de duplicar bloques completos.
- Mantener el contenido de la interfaz en Español (México) y el código en inglés.
- Conservar accesibilidad semántica, estados de foco y atributos ARIA.
- Permitir extensión mediante `className` sin reemplazar los estilos base.
- No incluir lógica de negocio ni acceso a datos dentro de componentes visuales.
- Mantener los componentes de `components/ui` independientes de cualquier módulo.
- Reservar `components/expedient` para patrones del Expediente reutilizables entre sus secciones.

## Convenciones

- Componentes y archivos: PascalCase.
- Props: camelCase y nombres descriptivos.
- `children` se utiliza para contenido libre; las regiones con propósito específico usan props explícitas.
- Las props nativas del elemento raíz se propagan cuando no generan colisiones.
- Los componentes con una prop visual `title` omiten el atributo HTML nativo `title` de su contrato.
- Los colores se seleccionan mediante tonos semánticos: `success`, `info`, `warning`, `critical` y `neutral`.
- Los estados vacíos, de carga y de error deben presentarse con los componentes oficiales.
- Los componentes no deben importar servicios, providers, hooks de negocio ni datos mock.

## Componentes generales

### Card

Contenedor principal para agrupar contenido relacionado. Sustituye el uso directo de estructuras de tarjeta repetidas y mantiene compatibilidad con `AppCard`.

Props principales:

| Prop | Tipo | Requerida | Uso |
|---|---|---:|---|
| `children` | `ReactNode` | No | Contenido de la tarjeta. |
| `title` | `ReactNode` | No | Encabezado de la tarjeta. |
| `description` | `ReactNode` | No | Descripción bajo el encabezado. |
| `footer` | `ReactNode` | No | Pie separado visualmente. |
| `collapsible` | `boolean` | No | Permite minimizar la tarjeta. Se activa por defecto cuando existe encabezado. |
| `defaultOpen` | `boolean` | No | Define si la tarjeta inicia expandida. Su valor predeterminado es `true`. |
| `className` | `string` | No | Extensión de estilos. |

Caso de uso: resúmenes, alertas, tablas, acciones y bloques informativos.

```tsx
<Card title="Estado de datos" description="Información de la fuente actual">
  Contenido
</Card>
```

Las tarjetas con encabezado muestran un control `Minimizar` / `Expandir` y permanecen abiertas por defecto. Las tarjetas sin título ni descripción conservan su comportamiento estático.

### PageHeader

Encabezado estándar de una página con título, descripción, contexto superior y acciones.

Props principales: `title`, `description`, `eyebrow`, `actions`, `descriptionClassName` y `className`.

Caso de uso: encabezado de Dashboard, Activos y futuros módulos.

```tsx
<PageHeader
  title="Activos TI"
  description="Administra el ciclo de vida de los activos tecnológicos."
  actions={<Button>Nuevo activo</Button>}
/>
```

### SectionHeader

Encabezado de segundo nivel para una sección. Puede incluir badge o acciones contextuales.

Props principales: `title`, `headingId`, `badge`, `actions` y `className`.

Caso de uso: resumen ejecutivo, actividad reciente o secciones del expediente.

```tsx
<SectionHeader
  headingId="alertas"
  title="Alertas prioritarias"
  badge={<StatusBadge appearance="counter">4 abiertas</StatusBadge>}
/>
```

### InfoGrid

Grilla responsiva para conjuntos breves de datos de lectura.

Props: acepta las props nativas de `div`, incluyendo `children` y `className`.

Caso de uso: estado de datos, metadatos y resúmenes del expediente.

```tsx
<InfoGrid>
  <InfoItem label="Origen" value="Datos simulados" />
</InfoGrid>
```

### InfoItem

Par etiqueta-valor para información compacta.

Props principales: `label`, `value`, `indicator` y `className`.

Caso de uso: información no editable dentro de `InfoGrid`.

```tsx
<InfoItem label="Activos cargados" value={5} indicator="●" />
```

### StatusBadge

Indicador compacto de estado o contador semántico.

Props principales:

| Prop | Valores | Predeterminado |
|---|---|---|
| `tone` | `success`, `info`, `warning`, `critical`, `neutral` | `neutral` |
| `appearance` | `status`, `counter` | `status` |
| `children` | `ReactNode` | Sin valor |

Caso de uso: estado de un activo, severidad o cantidad de alertas.

```tsx
<StatusBadge tone="success">Disponible</StatusBadge>
```

### ActionBar

Contenedor adaptable para agrupar acciones relacionadas.

Props: acepta props nativas de `div` y `className`.

Caso de uso: acciones rápidas, controles de una sección o acciones de documentos.

```tsx
<ActionBar>
  <Button>Guardar</Button>
  <Button variant="outline">Cancelar</Button>
</ActionBar>
```

### EmptyState

Estado informativo para colecciones sin registros.

Props principales: `title`, `description`, `icon`, `action` y `className`.

```tsx
<EmptyState
  title="No hay documentos"
  description="Agrega el primer documento del activo."
  action={<Button>Agregar documento</Button>}
/>
```

### LoadingState

Estado accesible para procesos de carga.

Props principales: `label` y `className`. El componente utiliza `role="status"` y `aria-live="polite"`.

```tsx
<LoadingState label="Cargando expediente..." />
```

### ErrorState

Estado accesible para errores recuperables.

Props principales: `title`, `description`, `action` y `className`. El componente utiliza `role="alert"`.

```tsx
<ErrorState
  description="Intenta nuevamente."
  action={<Button variant="outline">Reintentar</Button>}
/>
```

## Componentes del Expediente

### ExpedientSection

Contenedor estándar para cada sección funcional del Expediente del Activo.

Props principales: `title`, `headingId`, `description`, `badge`, `actions`, `children` y las props compatibles con `Card`.

Cada sección puede minimizarse de forma independiente, inicia abierta y conserva intacto su contenido. `collapsible={false}` permite fijar una sección cuando un flujo específico lo requiera.

```tsx
<ExpedientSection title="Información general" headingId="informacion-general">
  Contenido de la sección
</ExpedientSection>
```

### ExpedientSectionHeader

Especialización semántica de `SectionHeader` para encabezados del Expediente.

Props: las mismas que `SectionHeader`.

Caso de uso: encabezado consistente de cada sección, con estado o acción opcional.

### PropertyGrid

Grilla responsiva para propiedades del activo. Reutiliza `InfoGrid` y adapta sus columnas al Expediente.

Props: las mismas que `InfoGrid`.

```tsx
<PropertyGrid>
  <PropertyItem label="Marca" value="Dell" />
  <PropertyItem label="Modelo" value="Latitude 5450" />
</PropertyGrid>
```

### PropertyItem

Especialización de `InfoItem` para una propiedad del Expediente.

Props: `label`, `value`, `indicator`, `className` y props nativas de párrafo.

### TimelineCard

Tarjeta para un evento cronológico del historial o mantenimiento.

Props principales: `title`, `description`, `timestamp`, `indicator`, `children` y props compatibles con `Card`.

```tsx
<TimelineCard
  title="Activo asignado"
  description="Asignado al área de Sistemas."
  timestamp="Hoy, 09:42"
/>
```

### DocumentCard

Tarjeta para representar documentos o evidencias asociados al Expediente.

Props principales: `name`, `type`, `metadata`, `icon`, `actions`, `children` y props compatibles con `Card`.

```tsx
<DocumentCard
  name="Factura de compra.pdf"
  type="Factura"
  metadata="PDF · 1.2 MB"
  actions={<Button variant="outline">Ver documento</Button>}
/>
```

## Compatibilidad

- `AppCard` se conserva como alias de `Card` para evitar romper consumidores existentes.
- `PageTitle` y `SectionTitle` continúan siendo primitivas tipográficas y son utilizadas internamente por los nuevos encabezados.
- `Button` mantiene su API y variantes actuales.

## Criterios para nuevos componentes

Antes de crear un componente adicional se deberá comprobar que:

1. El patrón aparece en más de un contexto o está definido por una especificación funcional.
2. No puede resolverse componiendo los elementos existentes.
3. No contiene lógica de negocio.
4. Incluye tipos explícitos y soporte para `className` cuando sea pertinente.
5. Tiene estados accesibles y contenido en Español (México).
6. Se documentan props, caso de uso y ejemplo en este documento.
