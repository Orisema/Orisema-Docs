# Orisema Infrastructure

Herramienta comunitaria experimental para implementar e inspeccionar aplicaciones en servidores Linux.

La documentación técnica completa está disponible en el [repositorio original](https://github.com/Orisema/Orisema-Infrastructure). La mayoría de los documentos técnicos están actualmente en portugués.

> No utilice el proyecto en producción sin evaluar los riesgos.

## Guías disponibles en este portal

- [Descripción general](./infrastructure/overview.md)
- [Instalación y verificación](./infrastructure/installation.md)
- [Primeros pasos](./infrastructure/quickstart.md)

## Rotación de secretos en la Beta 2

En un servicio con un único vínculo de Podman, la Beta 2 permite cambiar la referencia a un secreto externo ya creado sin cambiar el destino. La operación requiere autorización y confirmación por separado y puede interrumpir el servicio. Verifica la salud del candidato antes de finalizar. La reversión es manual.

[Procedimiento de laboratorio](https://github.com/Orisema/Orisema-Infrastructure/blob/v0.1.0-beta.2/docs/CLI.md#secret-rotation-review) · [v0.1.0-beta.2](https://github.com/Orisema/Orisema-Infrastructure/releases/tag/v0.1.0-beta.2)
