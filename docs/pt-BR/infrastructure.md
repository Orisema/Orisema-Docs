# Orisema Infrastructure

Ferramenta comunitária experimental para implantação, diagnóstico e recuperação de aplicações em servidores Linux.

A documentação técnica completa continua versionada no [repositório Orisema Infrastructure](https://github.com/Orisema/Orisema-Infrastructure).

- [Instalação](https://github.com/Orisema/Orisema-Infrastructure/blob/main/docs/INSTALLATION.md)
- [Início rápido](https://github.com/Orisema/Orisema-Infrastructure/blob/main/docs/QUICKSTART.md)
- [Arquitetura](https://github.com/Orisema/Orisema-Infrastructure/blob/main/docs/ARCHITECTURE.md)
- [Compatibilidade](https://github.com/Orisema/Orisema-Infrastructure/blob/main/docs/COMPATIBILITY.md)

> Conteúdo centralizado e sincronização automática com os repositórios de origem serão etapas posteriores.

## Guias disponíveis neste portal

- [Visão geral](./infrastructure/overview.md)
- [Instalação e verificação](./infrastructure/installation.md)
- [Primeiros passos](./infrastructure/quickstart.md)

## Rotação de secrets na Beta 2

Em um serviço com um único vínculo Podman, a Beta 2 permite trocar a referência a um secret externo já criado, mantendo o destino. A operação exige autorização e confirmação separadas e pode interromper o serviço. Verifique a saúde do candidato antes de concluir. O rollback é manual.

[Procedimento de laboratório](https://github.com/Orisema/Orisema-Infrastructure/blob/v0.1.0-beta.2/docs/CLI.md#secret-rotation-review) · [v0.1.0-beta.2](https://github.com/Orisema/Orisema-Infrastructure/releases/tag/v0.1.0-beta.2)
