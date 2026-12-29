# Installation and verification

> **Experimental. Use only in a disposable lab.**

[v0.1.0-beta.2](https://github.com/Orisema/Orisema-Infrastructure/releases/tag/v0.1.0-beta.2) · Linux / Podman

Installation was tested on Linux AMD64. The ARM64 binary was cross-built and inspected without native testing. Install Podman separately and use the same account throughout the lab.

## Per-user installation

Start in an empty directory with curl, Cosign, an authenticated GitHub CLI and GNU utilities. Review the script before running it. The installer checks the checksum signature, archive hash and GitHub attestation. Stop on any error.

```sh
version=v0.1.0-beta.2
curl -fsSLo install.sh "https://raw.githubusercontent.com/Orisema/Orisema-Infrastructure/${version}/install.sh" && less install.sh
```

```sh
sh install.sh --version "v0.1.0-beta.2" --user &&
  "${XDG_BIN_HOME:-$HOME/.local/bin}/orisema" version
```

Check the version and commit below. Add the executable directory to PATH for the quick start.

```text
Version: v0.1.0-beta.2
Commit: 554103cb094a415fca6970ac79c7ab5cb4a3a661
```

```sh
export PATH="${XDG_BIN_HOME:-$HOME/.local/bin}:$PATH"
```

Beta 1 cannot read journals containing v4 records, even closed ones. Preserve the original directory and a compatible binary.

[Compatibility and recovery](https://github.com/Orisema/Orisema-Infrastructure/blob/v0.1.0-beta.2/docs/COMPATIBILITY.md#beta-2-store-compatibility) · [Quick start](./quickstart.md)

## Uninstall

Review the script before removing the executable. Containers and journals are preserved.

```sh
curl -fsSLo uninstall.sh https://raw.githubusercontent.com/Orisema/Orisema-Infrastructure/v0.1.0-beta.2/uninstall.sh && less uninstall.sh
```

```sh
sh uninstall.sh --user
```
