# Licencias y Servicios Recurrentes

## Objetivo

Controlar licencias, suscripciones y servicios de TI con vigencia o pago recurrente, como correo institucional, Aspel, AnyDesk, antivirus, nube, hosting y soporte.

## Alcance implementado

- Alta, consulta y edición.
- Periodicidad mensual, trimestral, semestral, anual o pago único.
- Proveedor, modalidad, cantidad, importe, moneda y referencia contractual.
- Fechas de inicio, vencimiento y próximo pago.
- Renovación automática y anticipación configurable para alertas.
- Registro cronológico de pagos y renovaciones.
- Alertas de vencidos y próximos en el Dashboard.

## Reglas

- Registrar una renovación conserva los periodos anteriores.
- Si la renovación incluye fin de periodo, actualiza el vencimiento y próximo pago del contrato.
- Los importes no pueden ser negativos y la moneda utiliza códigos de tres caracteres.
- Desactivar un contrato conserva su historial y lo excluye de alertas.

## Fuera de alcance

- Contabilidad y cuentas por pagar.
- Conciliación bancaria o aprobación de pagos.
- Correos, mensajes o renovaciones automáticas.
- Carga de facturas, contratos o comprobantes.
