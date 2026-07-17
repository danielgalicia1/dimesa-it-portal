# Expediente del Activo

## Objetivo del módulo

Definir la estructura funcional estándar del Expediente del Activo TI, entendido como la vista principal que concentra su información general, técnica, administrativa, documental y operativa durante todo su ciclo de vida.

Esta especificación será la fuente de verdad para diseñar las futuras secciones del expediente, sus formularios, validaciones, relaciones y permisos, sin definir todavía una implementación de interfaz, API o base de datos.

## Alcance

El Expediente del Activo deberá:

- Representar cualquier tipo de Activo TI mediante una estructura común y perfiles técnicos especializados.
- Permitir consultar la situación actual del activo y su trazabilidad histórica.
- Centralizar asignaciones, hardware, software, licencias, garantías, mantenimientos, documentos, evidencias, relaciones y observaciones.
- Mantener separados los datos actuales editables de los eventos históricos inmutables.
- Mostrar solamente los campos técnicos aplicables al tipo de activo.
- Preparar un contrato funcional común para futuras integraciones con API REST, base de datos, autenticación y Query Engine.

Quedan fuera de este Sprint:

- Implementación de componentes o pantallas.
- Cambios al layout, navegación o estilos.
- Diseño físico de base de datos.
- Definición de endpoints.
- Matriz definitiva de roles y permisos.
- Automatizaciones, notificaciones o carga real de archivos.

## Reglas funcionales transversales

- El número de inventario identificará de forma única al Activo TI.
- Las fechas y horas se almacenarán con zona horaria y se mostrarán en la zona local del portal.
- Los campos obligatorios podrán depender del tipo, estado y etapa del ciclo de vida del activo.
- Todo cambio de estado, asignación, mantenimiento o relación relevante generará un evento de Historial.
- El Historial será cronológico, automático e inmutable.
- Los registros operativos podrán desactivarse o cerrarse cuando corresponda, pero no deberán eliminar información histórica.
- Los documentos y evidencias almacenarán metadatos y una referencia segura al archivo; el expediente no definirá el mecanismo físico de almacenamiento.
- Los campos calculados o provenientes de otras entidades se mostrarán como solo lectura.
- Las relaciones deberán utilizar identificadores estables y no texto duplicado como vínculo principal.
- La edición futura estará sujeta a autenticación, permisos y auditoría.

## Flujo de navegación

1. El usuario accede al listado de Activos TI.
2. Selecciona un activo mediante su número de inventario o nombre.
3. El portal abre el Expediente del Activo en Información General.
4. El usuario navega entre secciones sin perder el contexto del activo seleccionado.
5. Las entidades relacionadas podrán abrir su propio expediente y conservar una ruta de regreso al activo.
6. Las acciones permitidas dependerán del estado del activo y de los permisos del usuario autenticado.

### Diagrama de navegación

```text
Listado de Activos TI
        |
        v
Expediente del Activo
        |
        +-- Información General
        +-- Operación
        +-- Usuario Asignado
        +-- Hardware
        +-- Software
        +-- Licencias
        +-- Garantías
        +-- Mantenimiento
        +-- Baja
        +-- Historial
        +-- Documentos
        +-- Evidencias
        +-- Bitácora
        +-- Relaciones
        +-- Observaciones
                 |
                 v
        Expedientes relacionados
                 |
                 +--> Regresar al Expediente del Activo
```

## Estructura completa del Expediente

Todas las secciones usarán el mismo patrón: resumen consultable, campos tipados, reglas de obligatoriedad, procedencia visible y acciones condicionadas por permisos. En las tablas siguientes, “Condicional” significa que el campo será obligatorio únicamente cuando aplique una regla de negocio indicada.

## 1. Información General

### Objetivo

Identificar el activo y mostrar su situación administrativa actual dentro del ciclo de vida.

### Información que almacenará

Datos comunes a todos los Activos TI, independientemente de su perfil técnico.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID del activo | UUID/identificador | Sí | No | Sistema |
| Número de inventario | Texto | Sí | Sí | Registro de Activos TI |
| Nombre | Texto | Sí | Sí | Registro de Activos TI |
| Tipo de activo | Catálogo | Sí | Sí, con restricción | Catálogo de tipos de activo |
| Marca | Texto/Catálogo | Sí | Sí | Registro de Activos TI |
| Modelo | Texto | Sí | Sí | Registro de Activos TI |
| Número de serie | Texto | Sí | Sí | Etiqueta o fabricante |
| Estado | Catálogo | Sí | Sí, mediante transición | Ciclo de vida del activo |
| Ubicación | Relación | No; opcional durante el alta | Sí | Alta, asignación u Operación |
| Área | Relación | No durante el alta | Sí, mediante proceso | Usuario asignado u Operación |
| Proveedor de adquisición | Relación | No | Sí | Expediente del proveedor |
| Fecha de adquisición | Fecha | No | Sí | Factura/registro de compra |
| Costo de adquisición | Decimal/moneda | No | Sí | Factura/registro de compra |
| Fecha de registro | Fecha y hora | Sí | No | Sistema |
| Última actualización | Fecha y hora | Sí | No | Sistema |

### Relaciones con otras entidades

Tipo de Activo, Ubicación, Área, Proveedor, Usuario, Garantía, Documento e Historial.

### Validaciones

- El número de inventario deberá ser único y no podrá quedar vacío.
- El número de serie deberá ser único cuando el fabricante lo proporcione.
- El estado deberá respetar las transiciones definidas en el ciclo de vida.
- El tipo de activo no podrá cambiar si invalida información técnica o relaciones existentes sin confirmación y trazabilidad.
- El costo no podrá ser negativo y deberá conservar su moneda.
- La fecha de adquisición no podrá ser posterior a la fecha actual.
- El estado `En operación` requerirá Ubicación y Área, y no podrá coexistir con una asignación personal vigente.

### Casos de uso

- Registrar e identificar un nuevo Activo TI.
- Consultar su estado, ubicación y datos de compra.
- Actualizar información administrativa autorizada.
- Iniciar una asignación, puesta en operación, mantenimiento, reasignación o baja.

## 2. Usuario Asignado

### Objetivo

Conocer quién utiliza actualmente el activo y conservar la trazabilidad de sus asignaciones.

### Información que almacenará

Asignación vigente, área de uso, responsable administrativo y fechas asociadas.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID de asignación | UUID/identificador | Sí | No | Sistema |
| Usuario asignado | Relación | Condicional | Sí, mediante asignación | Catálogo de usuarios/personas |
| Área del usuario | Relación | Condicional | No | Perfil del usuario |
| Ubicación de asignación | Relación | Condicional | Sí | Catálogo de ubicaciones |
| Fecha de asignación | Fecha y hora | Condicional | Sí, con permiso | Proceso de asignación |
| Responsable TI | Relación | Condicional | No | Usuario autenticado |
| Estado de asignación | Catálogo | Sí | No, mediante proceso | Sistema |
| Fecha de devolución | Fecha y hora | No | Sí, al cerrar | Proceso de devolución |
| Motivo de cierre | Catálogo/Texto | Condicional | Sí, al cerrar | Proceso de devolución |
| Acta de entrega | Relación | No | Sí | Documentos |

### Relaciones con otras entidades

Activo TI, Usuario, Área, Ubicación, Responsable TI, Documento e Historial.

### Validaciones

- Un activo solo podrá tener una asignación vigente.
- Un activo en estado Asignado deberá tener usuario, fecha de asignación y Responsable TI.
- La fecha de devolución no podrá ser anterior a la fecha de asignación.
- No se podrá asignar un activo en Recepción, En preparación, En mantenimiento o Baja.
- Cerrar o cambiar una asignación deberá generar un evento de Historial.

### Casos de uso

- Asignar un activo disponible a un usuario.
- Consultar al usuario y área actuales.
- Registrar devolución o reasignación.
- Consultar asignaciones anteriores desde el Historial.

## 3. Hardware

### Objetivo

Registrar las características físicas y técnicas propias del perfil del activo.

### Información que almacenará

Atributos técnicos variables según el tipo de activo y componentes físicos relevantes.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| Perfil de activo | Relación/Catálogo | Sí | No | Tipo de activo |
| Procesador | Texto | Condicional | Sí | Fabricante/inspección técnica |
| Memoria RAM | Entero + unidad | Condicional | Sí | Fabricante/inspección técnica |
| Almacenamiento | Estructura repetible | Condicional | Sí | Fabricante/inspección técnica |
| Dirección MAC | Texto | No | Sí | Configuración del dispositivo |
| Dirección IP | Texto | No | Sí | Configuración de red |
| Firmware/BIOS | Texto | No | Sí | Dispositivo |
| Número de puertos | Entero | Condicional | Sí | Fabricante/inspección técnica |
| Capacidad | Decimal + unidad | Condicional | Sí | Fabricante |
| Autonomía | Duración | Condicional | Sí | Fabricante/prueba técnica |
| Contador de impresiones | Entero | Condicional | Sí | Dispositivo |
| Componentes adicionales | Lista estructurada | No | Sí | Inspección técnica |
| Fecha de verificación | Fecha y hora | No | No | Sistema/inspección técnica |

### Relaciones con otras entidades

Activo TI, Tipo de Activo, Perfil de Activo, Mantenimiento, Evidencia e Historial.

### Validaciones

- Solo se mostrarán campos permitidos por el Perfil de Activo.
- Capacidades, cantidades y contadores no podrán ser negativos.
- Las direcciones MAC e IP deberán cumplir su formato.
- Los componentes identificables deberán evitar números de serie duplicados.
- Los cambios de componentes relevantes deberán relacionarse con mantenimiento o generar Historial.

### Casos de uso

- Registrar especificaciones iniciales.
- Consultar capacidad y configuración física.
- Actualizar componentes después de una mejora o reparación.
- Comparar la configuración actual con evidencias o mantenimientos.

## 4. Software

### Objetivo

Mantener el inventario de software instalado o configurado en el activo.

### Información que almacenará

Aplicaciones, sistemas operativos, versiones, estado de instalación y datos de verificación.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID de instalación | UUID/identificador | Sí | No | Sistema |
| Software | Relación/Catálogo | Sí | Sí | Catálogo de software |
| Versión | Texto | No | Sí | Dispositivo/fabricante |
| Tipo | Catálogo | Sí | Sí | Catálogo de software |
| Fecha de instalación | Fecha | No | Sí | Proceso de preparación/soporte |
| Estado | Catálogo | Sí | Sí | Verificación técnica |
| Método de instalación | Catálogo | No | Sí | Proceso operativo |
| Requiere licencia | Booleano | Sí | No | Catálogo de software |
| Licencia asociada | Relación | Condicional | Sí | Módulo de Licencias |
| Última verificación | Fecha y hora | No | No | Sistema/Responsable TI |
| Notas técnicas | Texto largo | No | Sí | Responsable TI |

### Relaciones con otras entidades

Activo TI, Software, Licencia, Proceso Operativo, Responsable TI e Historial.

### Validaciones

- No deberá existir una instalación activa duplicada del mismo software y versión en el activo.
- Si el software requiere licencia, deberá asociarse una licencia válida cuando el modelo de licenciamiento lo exija.
- La fecha de instalación no podrá ser posterior a la fecha actual.
- El estado deberá provenir del catálogo definido.
- Instalar, actualizar o retirar software crítico deberá generar Historial.

### Casos de uso

- Registrar software durante la preparación del activo.
- Consultar versiones instaladas.
- Asociar una instalación con su licencia.
- Registrar actualización o desinstalación.

## 5. Licencias

### Objetivo

Controlar las licencias de software o servicios asociadas al activo y su vigencia.

### Información que almacenará

Asignaciones de licencia, vigencia, modalidad, cantidad utilizada y estado.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID de asociación | UUID/identificador | Sí | No | Sistema |
| Licencia | Relación | Sí | Sí | Módulo de Licencias |
| Producto | Texto calculado | Sí | No | Expediente de la licencia |
| Modalidad | Catálogo calculado | Sí | No | Expediente de la licencia |
| Fecha de inicio | Fecha | No | Sí | Contrato/asignación |
| Fecha de vencimiento | Fecha | No | No | Expediente de la licencia |
| Cantidad asignada | Entero | Sí | Sí | Asignación de licencia |
| Estado | Catálogo calculado | Sí | No | Motor de reglas/licencia |
| Clave o referencia segura | Referencia protegida | No | Sí, con permiso | Gestor autorizado |
| Fecha de desvinculación | Fecha | No | Sí, al cerrar | Proceso de desvinculación |

### Relaciones con otras entidades

Activo TI, Licencia, Software, Proveedor, Contrato, Documento e Historial.

### Validaciones

- La cantidad asignada deberá ser mayor que cero y no superar la disponibilidad de la licencia.
- La fecha de inicio no podrá ser posterior al vencimiento.
- No se expondrán claves completas a usuarios sin permiso.
- Una licencia vencida no podrá registrarse como vigente.
- Vincular o desvincular una licencia deberá generar Historial.

### Casos de uso

- Asociar una licencia al activo o software instalado.
- Consultar vigencia y disponibilidad.
- Detectar licencias próximas a vencer.
- Desvincular una licencia al retirar un activo o software.

## 6. Garantías

### Objetivo

Registrar la cobertura de garantía aplicable al activo y facilitar su uso antes del vencimiento.

### Información que almacenará

Proveedor o fabricante, periodo de cobertura, condiciones, estado y documentos de respaldo.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID de garantía | UUID/identificador | Sí | No | Sistema |
| Tipo de garantía | Catálogo | Sí | Sí | Documento de garantía |
| Proveedor/Fabricante | Relación | Sí | Sí | Proveedores/fabricantes |
| Fecha de inicio | Fecha | Sí | Sí | Factura/garantía |
| Fecha de vencimiento | Fecha | Sí | Sí | Factura/garantía |
| Cobertura | Texto largo | Sí | Sí | Documento de garantía |
| Exclusiones | Texto largo | No | Sí | Documento de garantía |
| Folio o contrato | Texto | No | Sí | Proveedor |
| Estado | Catálogo calculado | Sí | No | Sistema |
| Documento de respaldo | Relación | No | Sí | Documentos |
| Contacto de soporte | Relación/Texto | No | Sí | Proveedor |

### Relaciones con otras entidades

Activo TI, Proveedor, Fabricante, Documento, Mantenimiento e Historial.

### Validaciones

- La fecha de vencimiento deberá ser igual o posterior a la fecha de inicio.
- El estado se calculará según vigencia y cancelación.
- Los folios deberán evitar duplicados para el mismo proveedor cuando corresponda.
- Usar una garantía deberá relacionarse con el mantenimiento o reclamación resultante.

### Casos de uso

- Registrar la garantía al dar de alta el activo.
- Consultar cobertura antes de solicitar reparación.
- Identificar garantías próximas a vencer.
- Asociar documentos y mantenimientos cubiertos.

## 7. Mantenimiento

### Objetivo

Gestionar y consultar actividades preventivas y correctivas realizadas sobre el activo.

### Información que almacenará

Solicitud, diagnóstico, trabajo realizado, costos, responsables, proveedor, fechas, resultado y evidencias.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID de mantenimiento | UUID/identificador | Sí | No | Sistema |
| Tipo | Catálogo | Sí | Sí | Solicitud de mantenimiento |
| Estado | Catálogo | Sí | Sí, mediante transición | Flujo de mantenimiento |
| Fecha de solicitud | Fecha y hora | Sí | No | Sistema |
| Fecha de envío/inicio | Fecha y hora | Condicional | Sí | Responsable TI |
| Fecha estimada de regreso | Fecha | No | Sí | Proveedor/Responsable TI |
| Fecha de regreso/cierre | Fecha y hora | Condicional | Sí, al cerrar | Responsable TI |
| Motivo | Texto largo | Sí | Sí | Solicitud/diagnóstico |
| Diagnóstico | Texto largo | Condicional | Sí | Técnico/proveedor |
| Trabajo realizado | Texto largo | Condicional | Sí | Técnico/proveedor |
| Proveedor | Relación | Condicional | Sí | Módulo de Proveedores |
| Responsable TI | Relación | Sí | No | Usuario autenticado |
| Costo | Decimal/moneda | No | Sí | Factura/proveedor |
| Resultado | Catálogo | Condicional | Sí, al cerrar | Responsable TI |
| Próximo mantenimiento | Fecha | No | Sí | Plan preventivo |
| Evidencias | Relación múltiple | No | Sí | Evidencias |

### Relaciones con otras entidades

Activo TI, Proveedor, Responsable TI, Garantía, Documento, Evidencia, Bitácora e Historial.

### Validaciones

- El motivo será obligatorio para abrir un mantenimiento.
- Proveedor será obligatorio cuando el servicio sea externo.
- La fecha de cierre no podrá ser anterior a la fecha de inicio.
- Diagnóstico, trabajo realizado y resultado serán obligatorios para cerrar el registro.
- El costo no podrá ser negativo.
- La apertura y cierre deberán aplicar transiciones válidas del activo y generar Historial.

### Casos de uso

- Programar mantenimiento preventivo.
- Registrar una reparación correctiva interna o externa.
- Dar seguimiento a un activo enviado con proveedor.
- Cerrar el servicio y actualizar la condición del activo.

## 8. Historial

### Objetivo

Conservar el registro cronológico e inmutable de todas las acciones relevantes realizadas sobre el activo.

### Información que almacenará

Eventos automáticos de creación, cambios de estado, asignaciones, mantenimientos, relaciones y actualizaciones críticas.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID del evento | UUID/identificador | Sí | No | Sistema |
| Fecha y hora | Fecha y hora | Sí | No | Sistema |
| Tipo de evento | Catálogo | Sí | No | Acción ejecutada |
| Descripción | Texto | Sí | No | Sistema |
| Estado anterior | Catálogo | No | No | Sistema |
| Estado nuevo | Catálogo | No | No | Sistema |
| Usuario actor | Relación | Sí | No | Autenticación |
| Entidad relacionada | Referencia polimórfica | No | No | Sistema |
| Valores relevantes | Estructura/JSON lógico | No | No | Sistema |
| Origen | Catálogo | Sí | No | Portal/API/automatización |
| Correlación | UUID/identificador | No | No | Sistema |

### Relaciones con otras entidades

Activo TI, Usuario autenticado y cualquier entidad que origine el evento.

### Validaciones

- Los eventos no podrán editarse ni eliminarse desde el expediente.
- Cada evento deberá tener fecha, actor, tipo y descripción.
- Los eventos automatizados identificarán claramente su origen técnico.
- Los cambios sensibles deberán conservar valores relevantes anteriores y nuevos sin exponer secretos.
- El orden se determinará por fecha y un identificador estable.

### Casos de uso

- Auditar el ciclo de vida completo.
- Identificar quién realizó un cambio y cuándo.
- Reconstruir asignaciones, estados y mantenimientos.
- Proporcionar contexto para soporte, reportes y auditorías.

## 9. Documentos

### Objetivo

Centralizar documentos formales asociados al activo.

### Información que almacenará

Metadatos, clasificación, vigencia, versión y referencia segura de facturas, manuales, garantías, actas y contratos.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID del documento | UUID/identificador | Sí | No | Sistema |
| Nombre | Texto | Sí | Sí | Usuario/carga de archivo |
| Tipo documental | Catálogo | Sí | Sí | Catálogo documental |
| Descripción | Texto largo | No | Sí | Usuario |
| Archivo | Referencia segura | Sí | Sí, mediante nueva versión | Almacenamiento documental |
| Formato MIME | Texto | Sí | No | Archivo |
| Tamaño | Entero | Sí | No | Archivo |
| Versión | Texto/Entero | Sí | No | Sistema |
| Fecha del documento | Fecha | No | Sí | Documento |
| Fecha de vigencia | Fecha | No | Sí | Documento |
| Clasificación | Catálogo | Sí | Sí | Política documental |
| Cargado por | Relación | Sí | No | Usuario autenticado |
| Fecha de carga | Fecha y hora | Sí | No | Sistema |
| Estado | Catálogo | Sí | Sí | Gestión documental |

### Relaciones con otras entidades

Activo TI, Usuario autenticado, Garantía, Licencia, Proveedor, Mantenimiento y Evidencia.

### Validaciones

- El archivo deberá cumplir formatos y tamaño permitidos.
- La clasificación determinará quién puede consultar o descargar el documento.
- Reemplazar contenido deberá crear una nueva versión, no sobrescribir la anterior.
- No se admitirán documentos activos sin archivo o referencia válida.
- La eliminación lógica deberá conservar trazabilidad.

### Casos de uso

- Adjuntar factura, manual, garantía o acta de entrega.
- Consultar documentos desde el expediente.
- Publicar una nueva versión.
- Restringir documentos sensibles según permisos.

## 10. Evidencias

### Objetivo

Respaldar visual o documentalmente una acción, condición o resultado relacionado con el activo.

### Información que almacenará

Fotografías, capturas, comprobantes y archivos vinculados a procesos concretos.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID de evidencia | UUID/identificador | Sí | No | Sistema |
| Título | Texto | Sí | Sí | Usuario |
| Tipo | Catálogo | Sí | Sí | Catálogo de evidencias |
| Archivo | Referencia segura | Sí | No | Carga de archivo/captura |
| Descripción | Texto largo | No | Sí | Usuario |
| Fecha de captura | Fecha y hora | Sí | Sí | Archivo/Usuario |
| Ubicación de captura | Texto/Georreferencia | No | Sí | Usuario/dispositivo |
| Proceso relacionado | Referencia polimórfica | Sí | Sí | Asignación/mantenimiento/baja |
| Cargada por | Relación | Sí | No | Usuario autenticado |
| Fecha de carga | Fecha y hora | Sí | No | Sistema |
| Integridad | Hash/Texto | Sí | No | Sistema |

### Relaciones con otras entidades

Activo TI, Mantenimiento, Asignación, Documento, Proceso Operativo, Usuario autenticado e Historial.

### Validaciones

- Toda evidencia deberá relacionarse con una acción o proceso identificable.
- El archivo deberá cumplir formatos y tamaño permitidos.
- La fecha de captura no podrá ser posterior a la fecha actual.
- El archivo original y su comprobación de integridad no deberán alterarse.
- Eliminar una evidencia requerirá permiso y conservará un evento de auditoría.

### Casos de uso

- Fotografiar el estado físico al recibir o entregar un activo.
- Respaldar un diagnóstico o reparación.
- Adjuntar evidencia de baja, devolución o cambio.
- Verificar posteriormente una acción operativa.

## 11. Bitácora

### Objetivo

Registrar notas operativas y seguimientos manuales que aportan contexto al trabajo diario, sin sustituir el Historial automático e inmutable.

### Información que almacenará

Entradas cronológicas de seguimiento, pendientes, comunicaciones y acuerdos relacionados con el activo.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID de entrada | UUID/identificador | Sí | No | Sistema |
| Fecha y hora | Fecha y hora | Sí | No | Sistema |
| Tipo de entrada | Catálogo | Sí | Sí | Usuario |
| Asunto | Texto | Sí | Sí | Usuario |
| Detalle | Texto largo | Sí | Sí, mientras esté abierta | Usuario |
| Autor | Relación | Sí | No | Usuario autenticado |
| Estado de seguimiento | Catálogo | Sí | Sí | Usuario |
| Fecha compromiso | Fecha y hora | No | Sí | Usuario |
| Responsable de seguimiento | Relación | No | Sí | Usuarios TI |
| Entidad relacionada | Referencia polimórfica | No | Sí | Mantenimiento/proveedor/documento |
| Fecha de cierre | Fecha y hora | No | No | Sistema |

### Relaciones con otras entidades

Activo TI, Usuario autenticado, Responsable TI, Proveedor, Mantenimiento, Documento e Historial.

### Validaciones

- Asunto, detalle, autor y tipo serán obligatorios.
- Una entrada cerrada no se editará; cualquier ampliación se registrará como nueva entrada.
- La fecha compromiso no podrá ser anterior a la creación cuando se registre inicialmente.
- Cerrar un seguimiento requerirá responsable y fecha de cierre.
- Las entradas no duplicarán eventos automáticos que correspondan al Historial.

### Casos de uso

- Registrar seguimiento con un proveedor.
- Documentar un pendiente técnico.
- Asignar y cerrar una acción de seguimiento.
- Conservar contexto operativo que no modifica el estado del activo.

## 12. Relaciones

### Objetivo

Mostrar y administrar vínculos explícitos entre el activo y otras entidades del portal.

### Información que almacenará

Tipo de relación, entidad relacionada, vigencia, dirección y contexto del vínculo.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID de relación | UUID/identificador | Sí | No | Sistema |
| Tipo de relación | Catálogo | Sí | Sí | Usuario/regla de negocio |
| Tipo de entidad | Catálogo | Sí | No | Entidad seleccionada |
| Entidad relacionada | Relación | Sí | Sí | Módulo correspondiente |
| Dirección | Catálogo | Sí | No | Definición de relación |
| Descripción | Texto | No | Sí | Usuario |
| Fecha de inicio | Fecha | No | Sí | Usuario/proceso |
| Fecha de fin | Fecha | No | Sí, al cerrar | Usuario/proceso |
| Estado | Catálogo | Sí | No | Sistema |
| Creada por | Relación | Sí | No | Usuario autenticado |

### Relaciones con otras entidades

Otros Activos TI, Usuario, Ubicación, Área, Proveedor, Licencia, Documento, Garantía, Mantenimiento y futuras entidades autorizadas.

### Validaciones

- Un activo no podrá relacionarse consigo mismo con el mismo tipo de relación.
- No se permitirán relaciones activas duplicadas.
- La entidad relacionada deberá existir y estar disponible para consulta.
- La fecha de fin no podrá ser anterior a la fecha de inicio.
- Crear o cerrar relaciones relevantes deberá generar Historial.

### Casos de uso

- Relacionar un monitor, dock o periférico con un equipo principal.
- Vincular un activo con proveedor, ubicación o licencia.
- Navegar entre expedientes relacionados.
- Consultar dependencias antes de reasignar o dar de baja.

## 13. Observaciones

### Objetivo

Conservar información complementaria del activo que no pertenece a una estructura especializada.

### Información que almacenará

Notas administrativas o técnicas, clasificación, vigencia y autoría.

### Campos

| Campo | Tipo de dato | Obligatorio | Editable | Fuente de información |
|---|---|---:|---:|---|
| ID de observación | UUID/identificador | Sí | No | Sistema |
| Categoría | Catálogo | Sí | Sí | Usuario |
| Observación | Texto largo | Sí | Sí, con trazabilidad | Usuario |
| Autor | Relación | Sí | No | Usuario autenticado |
| Fecha de creación | Fecha y hora | Sí | No | Sistema |
| Última edición | Fecha y hora | No | No | Sistema |
| Visibilidad | Catálogo | Sí | Sí | Usuario/política de acceso |
| Vigente | Booleano | Sí | Sí | Usuario |
| Motivo de cambio | Texto | Condicional | Sí | Usuario |

### Relaciones con otras entidades

Activo TI, Usuario autenticado y, cuando aplique, Historial.

### Validaciones

- La observación no podrá quedar vacía.
- La visibilidad deberá respetar la futura matriz de permisos.
- Editar una observación requerirá motivo y conservará trazabilidad.
- No se utilizarán observaciones para almacenar contraseñas, claves u otros secretos.
- La información estructurada deberá registrarse en su sección correspondiente.

### Casos de uso

- Registrar una condición particular del activo.
- Añadir contexto administrativo o técnico.
- Marcar una observación como no vigente sin eliminarla.
- Restringir una nota a usuarios autorizados.

## Criterios funcionales para futuras implementaciones

- El encabezado del expediente deberá mantener visible la identidad y el estado del activo al cambiar de sección.
- Cada sección deberá soportar estados vacío, lectura, edición autorizada, carga y error.
- La navegación deberá permitir enlaces directos a una sección sin perder el activo seleccionado.
- Las listas extensas deberán admitir búsqueda, filtros, orden y paginación.
- Las acciones sensibles deberán solicitar confirmación y generar Historial.
- La API futura deberá devolver contratos tipados y separar los datos del activo de sus colecciones relacionadas.
- El Query Engine deberá consultar las secciones sin convertir el expediente en una única respuesta monolítica.
- La autenticación deberá identificar al actor y la autorización deberá decidir qué puede consultar o editar.

## Estado de implementación - Sprint 7.7

La arquitectura base del Expediente del Activo quedó implementada con las siguientes decisiones:

- Ruta dinámica: `/assets/[code]`.
- Acceso al expediente desde el código del activo en el listado de Activos TI.
- Cabecera con nombre, código, estado, tipo de activo y ubicación.
- Navegación por anclas entre las 13 secciones definidas en esta especificación.
- Información General habilitada con los datos disponibles en `AssetProvider`.
- Usuario Asignado, Hardware, Software, Licencias, Garantías, Mantenimiento, Historial, Documentos, Evidencias, Bitácora, Relaciones y Observaciones visibles mediante `EmptyState` hasta su implementación.
- Composición basada en el Design System de Sprint 7.6, sin estilos globales adicionales.
- Ubicación mostrada temporalmente como no registrada porque el mock actual no contiene ese campo.

No se implementaron formularios, mutaciones, persistencia, carga de archivos ni lógica interna de las secciones pendientes.

## Estado de implementación - Sprint 7.8

El Sprint 7.8 quedó completado el 14 de julio de 2026 y convirtió Activos TI en el primer flujo vertical persistente del portal:

- Supabase/PostgreSQL como plataforma central de datos.
- Supabase Auth, perfiles y roles mínimos del portal.
- Row Level Security en todas las tablas expuestas.
- Alta, listado, búsqueda, filtros, consulta y edición de Activos TI.
- Perfil técnico inicial almacenado como estructura tipada por Perfil de Activo.
- Asignación, devolución y reasignación con una única asignación vigente.
- Apertura y cierre de mantenimientos con transiciones de estado.
- Historial automático e inmutable generado desde la base de datos.
- Modelado físico inicial de Software, Licencias, Garantías, Documentos, Evidencias, Bitácora, Relaciones y Observaciones.
- Bucket privado preparado para archivos del expediente.

Las migraciones y el seed se ejecutaron en Supabase local. También se validaron autenticación, rutas protegidas y los flujos persistentes habilitados del Expediente. Las interfaces detalladas de las secciones modeladas pero todavía no habilitadas se implementarán en Sprint posteriores expresamente autorizados.

## Estado de implementación - Sprint 7.9

El Sprint 7.9 quedó completado el 17 de julio de 2026 y cerró las operaciones básicas del inventario:

- El alta inicial acepta una Ubicación opcional, no solicita Área y registra automáticamente el estado `Registrado`.
- El catálogo de Usuarios asignables permite alta, consulta, edición, desactivación y reactivación.
- La baja del activo es un proceso dedicado, definitivo y restringido a Superadministrador, Administrador o Responsable de TI.
- Una asignación o mantenimiento vigente bloquean la baja hasta que el proceso sea cerrado.
- El motivo, las observaciones, la fecha y el actor permanecen trazables mediante datos del activo e Historial inmutable.
- El estado `En operación` permite registrar activos compartidos o de infraestructura con Ubicación y Área, sin crear una asignación personal ficticia.
- La sección Operación permite colocar, reubicar y retirar estos activos, y cada movimiento genera un evento específico en el Historial.
- Un activo puede entrar a mantenimiento desde `En operación` y regresar conservando su ubicación operativa.
