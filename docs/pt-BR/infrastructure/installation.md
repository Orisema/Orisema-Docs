# Instalação e verificação

> **Experimental. Use apenas em laboratório descartável.**

[v0.1.0-beta.2](https://github.com/Orisema/Orisema-Infrastructure/releases/tag/v0.1.0-beta.2) · Linux / Podman

A instalação foi testada em Linux AMD64. O binário ARM64 foi compilado e inspecionado, sem teste nativo. Instale Podman separadamente e mantenha o mesmo usuário durante todo o laboratório.

## Instalação por usuário

Em um diretório vazio, use curl, Cosign, GitHub CLI autenticada e utilitários GNU. Revise o script antes de executá-lo. O instalador verifica a assinatura dos checksums, o hash do arquivo e a atestação do GitHub. Interrompa em caso de erro.

```sh
version=v0.1.0-beta.2
curl -fsSLo install.sh "https://raw.githubusercontent.com/Orisema/Orisema-Infrastructure/${version}/install.sh" && less install.sh
```

```sh
sh install.sh --version "v0.1.0-beta.2" --user &&
  "${XDG_BIN_HOME:-$HOME/.local/bin}/orisema" version
```

Confira a versão e o commit abaixo. Inclua o diretório do executável no PATH para os próximos passos.

```text
Version: v0.1.0-beta.2
Commit: 554103cb094a415fca6970ac79c7ab5cb4a3a661
```

```sh
export PATH="${XDG_BIN_HOME:-$HOME/.local/bin}:$PATH"
```

A Beta 1 não lê journals com registros v4, mesmo encerrados. Preserve o diretório original e um binário compatível.

[Compatibilidade e recuperação](https://github.com/Orisema/Orisema-Infrastructure/blob/v0.1.0-beta.2/docs/COMPATIBILITY.md#beta-2-store-compatibility) · [Primeiros passos](./quickstart.md)

## Desinstalação

Revise o script antes de remover o executável. Os contêineres e journals são preservados.

```sh
curl -fsSLo uninstall.sh https://raw.githubusercontent.com/Orisema/Orisema-Infrastructure/v0.1.0-beta.2/uninstall.sh && less uninstall.sh
```

```sh
sh uninstall.sh --user
```
