# Orisema Data

Cliente experimental de PostgreSQL para un solo operador en un equipo local de confianza. No hay autenticación. No expongas el servicio a internet ni uses credenciales de producción.

## Inicio rápido con Git, Node.js 24 y Docker Compose

```sh
git clone https://github.com/Orisema/Orisema-Data.git
cd Orisema-Data
node scripts/init-env.mjs
docker compose up -d --build
```

Abre `http://localhost:8080`. Registra una base PostgreSQL de prueba distinta de la base interna de configuración. Prueba la conexión y ejecuta `SELECT 1;` en el editor. Debes obtener una fila con el valor 1.

[README](https://github.com/Orisema/Orisema-Data#quick-start-legacy-names-retained) · [SECURITY.md](https://github.com/Orisema/Orisema-Data/blob/main/SECURITY.md)
