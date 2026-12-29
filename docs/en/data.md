# Orisema Data

Experimental PostgreSQL client for one operator on a trusted local workstation. There is no authentication. Never expose it to the internet or use production credentials.

## Quick start with Git, Node.js 24 and Docker Compose

```sh
git clone https://github.com/Orisema/Orisema-Data.git
cd Orisema-Data
node scripts/init-env.mjs
docker compose up -d --build
```

Open `http://localhost:8080`. Add a test PostgreSQL database separate from the internal configuration database. Test the connection and run `SELECT 1;` in the editor. Expect one row containing 1.

[README](https://github.com/Orisema/Orisema-Data#quick-start-legacy-names-retained) · [SECURITY.md](https://github.com/Orisema/Orisema-Data/blob/main/SECURITY.md)
