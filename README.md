<p align="center">
  <img src="docs/logo/homedroid-logo-dark.svg" alt="Homedroid logo" width="440">
</p>

<h1 align="center">HomeDroid Next</h1>

<p align="center">
  <strong>Turn an old Android phone into a self-hosted home server.</strong><br>
  Run useful services, manage files, and access your home lab from a web dashboard — without requiring root.
</p>

<p align="center">
  <a href="https://github.com/yahya3886/HomeDroid-Next/actions/workflows/build.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/yahya3886/HomeDroid-Next/build.yml?branch=main&label=build" alt="Build status">
  </a>
  <img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white" alt="Android 8.0+">
  <img src="https://img.shields.io/badge/Root-not%20required-00AEEF" alt="Root not required">
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-GPL--3.0-blue.svg" alt="GPL-3.0 license">
  </a>
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#features">Features</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#building-from-source">Build</a> ·
  <a href="#security-and-privacy">Security</a> ·
  <a href="#credits-and-license">Credits</a>
</p>

> **About this project:** HomeDroid Next is a community-maintained fork of [Homedroid](https://github.com/sudiptacmd/homedroid), originally created by [Sudipta Goswami](https://github.com/sudiptacmd). It builds on the upstream project; see [Credits and license](#credits-and-license).

## Overview

Have an unused Android phone? HomeDroid Next helps turn it into a small, self-hosted server for your home network. Install the app, start the server, and manage services from the built-in web dashboard.

The project is designed to make practical server tools accessible on Android. It does not require a rooted phone, a separate Linux installation, or a desktop computer running around the clock.

## Features

- **Web dashboard** — manage services, files, settings, server status, and updates from a browser.
- **File access** — transfer and manage files with the dashboard, SSH, and SFTP.
- **Media server** — run Jellyfin and stream your media library.
- **Photo backup** — host Immich for backing up photos and videos.
- **Home automation** — run Home Assistant, MQTT, Node-RED, and other tools.
- **Networking** — use Tailscale, Cloudflare Tunnel, DNS tools, port forwarding, and Wake-on-LAN.
- **Self-hosted apps** — install supported services from the app catalog.
- **Local AI** — run supported local AI tools on compatible devices.
- **Optional root integrations** — selected advanced features can use root access when explicitly enabled; root is not required for normal operation.

Feature availability depends on the phone's Android version, CPU architecture, memory, storage, and the requirements of each service. Some services require a 64-bit device.

## Screenshots

<p align="center">
  <img src="docs/screenshots/dashboard-overview-dark.png" alt="Homedroid web dashboard in dark mode" width="900">
</p>

## Getting started

1. Download and install a compatible APK from the project's [Releases](https://github.com/yahya3886/HomeDroid-Next/releases) page when a build is published.
2. Open the app and start the server.
3. Copy the dashboard address shown by the app.
4. Open that address in a browser on the same trusted network.
5. Install and configure the services you want to use.

Keep the phone ventilated, use a healthy battery, and review Android battery settings so the operating system does not stop the server in the background.

## Requirements

- **Android 8.0 (API 26) or newer.**
- An ARM64 phone is recommended for the widest service compatibility.
- Enough free storage for the app, downloaded services, and your data.
- A stable network connection for downloading and accessing services.

Individual services may have higher requirements. Check their setup guides before installing them.

## Building from source

### Prerequisites

- JDK 17 or newer (CI uses JDK 21).
- Android SDK and the required Android build tools.
- Android NDK for native components.
- Go 1.23 or newer for native builds.

### Build

On Linux or macOS, the repository includes development setup helpers:

```sh
tools/setup-dev.sh --ndk --go
source tools/dev.sh
native/build-all.sh
./gradlew assembleRelease
```

Run the automated checks with:

```sh
node --test tests/*.test.cjs
./gradlew testDebugUnitTest lintDebug
```

The release APKs are generated under:

```
app/build/outputs/apk/release/
```

You can also download APK artifacts from successful [GitHub Actions builds](https://github.com/yahya3886/HomeDroid-Next/actions/workflows/build.yml).

For signing a release with your own key, copy `keystore.properties.example` to `keystore.properties` and fill in your signing details. Never commit your keystore or passwords.

## Security and privacy

- The app is designed to work without root for its core features.
- Protect dashboard credentials and only expose services to networks and people you trust.
- The dashboard's direct local-network address may use HTTP; use a properly configured encrypted access method for remote connections.
- Review permissions and service exposure before enabling optional features.
- Do not publish private keys, passwords, tokens, signing files, or diagnostic data that may identify your devices.

See the project's [permissions guide](docs/permissions.md) and security documentation for more details.

## Documentation

- [Contributing guide](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
- [Third-party components and licenses](THIRD_PARTY.md)
- [Documentation directory](docs/)
- [Upstream Homedroid project](https://github.com/sudiptacmd/homedroid)

## Contributing

Bug reports, documentation improvements, testing, and code contributions are welcome. Before making changes:

1. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md).
2. Keep changes focused and follow the existing architecture.
3. Add or update tests for behavior changes.
4. Describe what you tested, including the Android version and device architecture when relevant.

## Credits and license

HomeDroid Next is based on [Homedroid](https://github.com/sudiptacmd/homedroid) by **Sudipta Goswami** and its contributors. The upstream project and this fork are distributed under the [GNU General Public License v3.0](LICENSE).

Bundled third-party components retain their respective licenses. See [THIRD_PARTY.md](THIRD_PARTY.md) for details.
