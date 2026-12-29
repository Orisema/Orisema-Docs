# Orisema Data

Cliente SQL experimental para PostgreSQL. Use apenas em estação local confiável, com um único operador. Não há autenticação. Não exponha o serviço à internet nem use credenciais de produção.

## Início rápido com Git, Node.js 24 e Docker Compose

```sh
git clone https://github.com/Orisema/Orisema-Data.git
cd Orisema-Data
node scripts/init-env.mjs
docker compose up -d --build
```

Abra `http://localhost:8080`. Cadastre uma base PostgreSQL de teste separada da base interna de configuração. Teste a conexão e execute `SELECT 1;` no editor. O resultado esperado é uma linha com o valor 1.

[README](https://github.com/Orisema/Orisema-Data#quick-start-legacy-names-retained) · [SECURITY.md](https://github.com/Orisema/Orisema-Data/blob/main/SECURITY.md)
