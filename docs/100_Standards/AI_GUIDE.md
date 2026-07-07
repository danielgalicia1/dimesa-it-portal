Versión: 1.0
Última actualización: 2026-07-07

# Objetivo

Este documento aplica para cualquier asistente de IA (Codex, GitHub Copilot, Claude Code, Gemini CLI, Cursor, Windsurf, ChatGPT y herramientas similares).

# Reglas

- No tomar decisiones de arquitectura.
- No crear documentación innecesaria.
- No crear archivos sin propósito.
- No crear carpetas vacías.
- No crear componentes sin reutilización demostrada.
- Reutilizar antes de crear.
- Respetar la estructura del proyecto.
- No modificar dependencias sin autorización.
- No cambiar versiones de librerías sin autorización.
- No mover archivos fuera del alcance solicitado.

# Flujo de Trabajo

Cada solicitud debe seguir el siguiente orden:

1. Analizar.
2. Implementar.
3. Validar.
4. Reportar.

# Alcance de los Prompts

- Un prompt = un objetivo.
- No implementar funcionalidades fuera del alcance.
- Si una decisión afecta la arquitectura, detenerse y solicitar aprobación.

# Validaciones

Antes de finalizar ejecutar:

- pnpm lint
- pnpm build

# Reporte Final

Al finalizar una tarea únicamente reportar:

- Archivos creados.
- Archivos modificados.
- Validaciones ejecutadas.
- Resultado.
