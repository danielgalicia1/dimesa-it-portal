# Prompt 01 - Master Layout

## Contexto

Eres un desarrollador Senior especializado en Next.js 16, React 19, TypeScript, Tailwind CSS v4 y shadcn/ui.

Estás desarrollando una plataforma empresarial llamada **DIMESA IT Portal**.

La plataforma será utilizada por el Departamento de Tecnologías de la Información de una empresa para administrar:

* Inventario de equipos
* Licencias
* Credenciales
* Proveedores
* Manuales
* Mantenimientos
* Dashboard

---

## Objetivo

Construir el **Layout Maestro** de la aplicación.

Todavía NO desarrollar lógica de negocio.

No conectar base de datos.

No implementar autenticación.

Únicamente crear la estructura visual principal.

---

## Diseño

Inspiración:

* GitHub
* Linear
* Vercel Dashboard

Estilo:

* Profesional
* Minimalista
* Oscuro
* Mucho espacio en blanco
* Muy legible

---

## Colores

Background principal

#0D1117

Sidebar

#161B22

Cards

#21262D

Color primario

#2F81F7

Texto principal

#F0F6FC

Texto secundario

#8B949E

Verde

#238636

Amarillo

#D29922

Rojo

#DA3633

---

## Sidebar

Debe contener:

Dashboard

Activos

Credenciales

Licencias

Proveedores

Impresoras

Manuales

Configuración

---

## Header

Debe contener:

Nombre del sistema:

DIMESA IT Portal

Notificaciones

Avatar de usuario

---

## Área principal

Debe mostrar un placeholder indicando:

"Dashboard"

---

## Restricciones

Usar:

Next.js App Router

TypeScript

Tailwind

shadcn/ui

Componentes reutilizables

No utilizar CSS tradicional.

No utilizar Bootstrap.

No utilizar Material UI.

---

## Arquitectura

Crear componentes separados.

Ejemplo:

components/layout

Sidebar.tsx

Header.tsx

MainContent.tsx

Layout.tsx

Todo el código debe ser limpio, reutilizable y preparado para crecer.
