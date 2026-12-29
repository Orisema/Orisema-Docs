# Orisema Docs

Portal da comunidade Orisema construído com [Rspress](https://rspress.dev/).

## Desenvolvimento

Node.js 22+:

```bash
npm install
npm run dev
```

Execute `npm run build` antes de abrir um PR. A etapa `postbuild` confere os links dos guias nos três idiomas, compara a versão da página de Infrastructure com a de instalação e preserva os endereços antigos da visão geral. Também compara a sequência de comandos dos três guias com a referência da Beta 2, sem executar o deploy. Use `infrastructure/overview.md` para evitar colisão com a rota de `infrastructure.md`.

## Publicação

Após merge na `main`, o workflow `.github/workflows/deploy-pages.yml` compila e publica o site.

1. Em **Settings → Pages**, selecione **GitHub Actions**.
2. Crie um CNAME DNS de `docs.orisema.tec.br` para `orisema.github.io`.
3. Configure o domínio personalizado em **Settings → Pages** e ative HTTPS após a verificação.

A documentação técnica completa permanece nos repositórios de origem. A sincronização automática ainda não foi implementada.

## Idiomas

Português brasileiro (principal), inglês e espanhol (conteúdo introdutório).

## Licença

Apache-2.0.
