# Database Seed

Esta carpeta se conserva como referencia de arquitectura.

Desde Sprint 7.8, los seeds ejecutables viven en `portal/supabase/seed.sql` para ser compatibles con Supabase CLI. Los seeds deberán:

- Ser deterministas e idempotentes.
- Excluir credenciales y datos sensibles.
- Mantenerse separados de los mocks de interfaz.
- Ejecutarse únicamente mediante procesos documentados de infraestructura.
