# Instalación y verificación

> **Experimental. Usa solo un entorno de laboratorio desechable.**

[v0.1.0-beta.2](https://github.com/Orisema/Orisema-Infrastructure/releases/tag/v0.1.0-beta.2) · Linux / Podman

La instalación se probó en Linux AMD64. El binario ARM64 se compiló e inspeccionó sin pruebas nativas. Instala Podman por separado y usa la misma cuenta durante todo el laboratorio.

## Instalación por usuario

Empieza en un directorio vacío con curl, Cosign, GitHub CLI autenticada y utilidades GNU. Revisa el script antes de ejecutarlo. El instalador verifica la firma de las sumas de comprobación, el hash del archivo y la atestación de GitHub. Detente si falla algún paso.

```sh
version=v0.1.0-beta.2
curl -fsSLo install.sh "https://raw.githubusercontent.com/Orisema/Orisema-Infrastructure/${version}/install.sh" && less install.sh
```

```sh
sh install.sh --version "v0.1.0-beta.2" --user &&
  "${XDG_BIN_HOME:-$HOME/.local/bin}/orisema" version
```

Comprueba la versión y el commit que figuran abajo. Añade el directorio del ejecutable al PATH para los primeros pasos.

```text
Version: v0.1.0-beta.2
Commit: 554103cb094a415fca6970ac79c7ab5cb4a3a661
```

```sh
export PATH="${XDG_BIN_HOME:-$HOME/.local/bin}:$PATH"
```

La Beta 1 no puede leer diarios con registros v4, aunque estén cerrados. Conserva el directorio original y un binario compatible.

[Compatibilidad y recuperación](https://github.com/Orisema/Orisema-Infrastructure/blob/v0.1.0-beta.2/docs/COMPATIBILITY.md#beta-2-store-compatibility) · [Primeros pasos](./quickstart.md)

## Desinstalación

Revisa el script antes de eliminar el ejecutable. Se conservan los contenedores y los diarios.

```sh
curl -fsSLo uninstall.sh https://raw.githubusercontent.com/Orisema/Orisema-Infrastructure/v0.1.0-beta.2/uninstall.sh && less uninstall.sh
```

```sh
sh uninstall.sh --user
```
