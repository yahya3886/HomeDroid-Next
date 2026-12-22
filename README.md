<p align="center">
  <img src="docs/logo/homedroid-logo-dark.svg" alt="Homedroid logo" width="360">
</p>

<h1 align="center">HomeDroid Next</h1>

<p align="center">
  <strong>A community-maintained continuation of Homedroid, focused on Next-specific improvements.</strong><br>
  Turn an Android phone into a self-hosted home server — no root required for normal operation.
</p>

<p align="center">
  <a href="https://github.com/yahya3886/HomeDroid-Next/actions/workflows/build.yml"><img src="https://img.shields.io/github/actions/workflow/status/yahya3886/HomeDroid-Next/build.yml?branch=main&label=build" alt="Build status"></a>
  <img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white" alt="Android 8.0+">
  <img src="https://img.shields.io/badge/Root-not%20required-00AEEF" alt="Root not required">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-blue.svg" alt="GPL-3.0 license"></a>
</p>

**Translations:** [Türkçe](README.tr.md) · [العربية](README.ar.md) · [繁體中文（台灣）](README.zh-TW.md)

## What is HomeDroid Next?

HomeDroid Next is a community-maintained fork of [Homedroid](https://github.com/sudiptacmd/homedroid), originally created by [Sudipta Goswami](https://github.com/sudiptacmd). It preserves the upstream app's self-hosted Android-server foundation and focuses this README on the additions and changes maintained by Next.

## What's specific to Next?

- **IPCam capture management:** delete individual completed photo, video and audio captures from the web dashboard after confirmation.
- **Backup Manager:** manually delete selected backup archives after confirmation.
- **Next updater:** check HomeDroid Next releases, choose the APK matching the device ABI, and handle legacy and current APK asset names.
- **MacroPads localization:** display the app title in supported app languages.
- **Polyfin catalog integration:** install Polyfin on ARM64 and AMD64 devices with its embedded PostgreSQL database and persistent media storage. The first-administrator setup code is surfaced in the HomeDroid web dashboard.
- **Release pipeline:** build APKs for supported architectures, sign releases with the project's permanent signing key, and publish SHA-256 checksums.
- **Service runtime support:** optional non-root service user identities and private shared-memory support required by selected services.

## Upstream foundation

The dashboard, app catalog, service runtime, and integrations inherited from Homedroid remain upstream-based functionality; they are not presented as original Next features. Next also carries selected upstream 2.0.2 fixes: per-module shared memory, more reliable Git auto-deploy polling, Immich/Romm Valkey-Lua compatibility, HTTP/TLS failure isolation, Battery Guard improvements, and mobile navigation and language fixes.

For upstream functionality and its original documentation, visit the [Homedroid repository](https://github.com/sudiptacmd/homedroid).

## Download and requirements

Download available APKs from [HomeDroid Next Releases](https://github.com/yahya3886/HomeDroid-Next/releases).

- Android 8.0 (API 26) or newer.
- ARM64 is recommended; service architecture support varies.
- Storage, memory and CPU requirements depend on the services you install.
- Root is not required for normal operation. Some optional advanced integrations may use it.

Polyfin typically needs about **250–500 MB RAM**; actual use depends on library size and workload.

## Build and test

Prerequisites: JDK 17+, Android SDK/NDK, and Go 1.23+ for native components.

    tools/setup-dev.sh --ndk --go
    source tools/dev.sh
    native/build-all.sh
    ./gradlew assembleRelease

Run repository checks:

    node --test tests/*.test.cjs
    ./gradlew testDebugUnitTest lintDebug

For release signing, copy keystore.properties.example to keystore.properties and provide your own signing details. Never commit signing keys or passwords.

## Next documentation

- [HomeDroid Next 2.0.2-1 release notes](docs/releases/v2.0.2-1.md)
- [Changelog](CHANGELOG.md)
- [Contributing guide](CONTRIBUTING.md)
- [Permissions guide](docs/permissions.md)
- [Third-party components and licenses](THIRD_PARTY.md)

## Credits and license

HomeDroid Next is based on [Homedroid](https://github.com/sudiptacmd/homedroid) by Sudipta Goswami and its contributors. This fork is distributed under the [GNU GPL v3.0](LICENSE). Third-party components retain their respective licenses; see [THIRD_PARTY.md](THIRD_PARTY.md).
