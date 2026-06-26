# Arquitectura General

## Objetivo

Definir la arquitectura funcional y tecnológica de DIMESA IT Portal, estableciendo las bases sobre las cuales se desarrollará la plataforma.

---

# Tipo de Sistema

DIMESA IT Portal será una Progressive Web App (PWA) orientada a la administración integral del Departamento de Tecnologías de la Información.

La plataforma estará disponible desde navegador web y podrá utilizarse desde computadoras, tabletas y teléfonos móviles sin necesidad de desarrollar aplicaciones independientes.

---

# Usuarios

## Administrador TI

Responsable de la administración completa del sistema.

Funciones:

* Configuración general.
* Administración de usuarios.
* Administración de permisos.
* Gestión completa de módulos.
* Configuración del sistema.

---

## Ingeniero TI

Usuario operativo del sistema.

Funciones:

* Administración del inventario.
* Gestión documental.
* Registro de mantenimientos.
* Administración de licencias.
* Administración de proveedores.
* Consulta de infraestructura.
* Registro de incidencias.

Todos los integrantes actuales del área de TI utilizarán este rol.

---

## Dirección

Acceso únicamente de consulta.

Podrá visualizar indicadores generales y reportes ejecutivos sin modificar información.

---

# Arquitectura de Acceso

El sistema será accesible mediante:

* Computadora
* Laptop
* Tablet
* Teléfono móvil

La interfaz será adaptable (Responsive Design).

---

# Arquitectura de Autenticación

Versión Inicial

* Usuario
* Contraseña

Versión Futura

* Inicio de sesión mediante Google Workspace.

La arquitectura deberá permitir agregar nuevos mecanismos de autenticación sin modificar el núcleo del sistema.

---

# Arquitectura de Despliegue

Versión Inicial

Dominio corporativo de DIMESA.

Hospedaje en el servidor actual con acceso mediante cPanel.

Versión Futura

Posibilidad de migrar a infraestructura dedicada o servicios en la nube sin afectar la operación del sistema.

---

# Información Crítica

El sistema administrará información considerada crítica para la operación del Departamento de TI.

Entre ella:

* Contraseñas.
* Credenciales.
* Inventario.
* Licencias.
* Servidores.
* Infraestructura.
* Procedimientos.
* Manuales.
* Diagramas.
* Contactos de proveedores.
* Contratos.
* Garantías.

---

# Principios de Arquitectura

1. Simplicidad antes que complejidad.

2. Escalabilidad desde el diseño.

3. Seguridad por defecto.

4. Una sola fuente de información.

5. Diseño modular.

6. Documentación integrada al sistema.

7. Disponibilidad desde cualquier dispositivo.

---

# Objetivo Final

Construir una plataforma escalable que concentre el conocimiento operativo del Departamento de TI de DIMESA, permitiendo una administración eficiente, segura y preparada para el crecimiento futuro.
