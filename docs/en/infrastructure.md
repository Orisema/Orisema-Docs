# Orisema Infrastructure

An experimental community tool for deploying and inspecting applications on Linux servers.

For detailed technical documentation, see the [source repository](https://github.com/Orisema/Orisema-Infrastructure). Most technical documents are currently written in Portuguese.

> Do not use in production without evaluating the risks.

## Guides available in this portal

- [Overview](./infrastructure/overview.md)
- [Installation and verification](./infrastructure/installation.md)
- [Quick start](./infrastructure/quickstart.md)

## Secret rotation in Beta 2

For a service with a single Podman binding, Beta 2 can switch the reference to an existing external secret while keeping the target. This requires separate authorization and confirmation and can interrupt service. Verify candidate health before completion. Rollback is manual.

[Lab procedure](https://github.com/Orisema/Orisema-Infrastructure/blob/v0.1.0-beta.2/docs/CLI.md#secret-rotation-review) · [v0.1.0-beta.2](https://github.com/Orisema/Orisema-Infrastructure/releases/tag/v0.1.0-beta.2)
