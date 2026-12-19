# Contributing to HomeDroid Next

Thanks for helping improve HomeDroid Next, a community-maintained fork of
[Homedroid](https://github.com/sudiptacmd/homedroid). Bug reports from real devices,
compatibility notes and focused patches are welcome.

## Before opening an issue

- Search [existing issues](https://github.com/yahya3886/HomeDroid-Next/issues) first.
- Include the phone model, Android version, CPU architecture and the HomeDroid Next version.
- For service problems, include the relevant dashboard log or a redacted excerpt from
  `files/logs/`. Remove passwords, tokens, private URLs, public IP addresses and other
  personal information before posting.
- Never attach signing keys, keystores, passwords, private configuration files or unredacted
  diagnostic output.

Use the repository's [issue tracker](https://github.com/yahya3886/HomeDroid-Next/issues)
for bugs and actionable feature requests. If GitHub Discussions are enabled for this
repository, use them for setup questions and broader ideas. Requests for new catalog modules
should explain the use case and link to any existing related issue.

## Development setup

### Dashboard changes without a phone

For dashboard-only work, run the mock server from the repository root with Node.js:

```sh
node tests/dashboard-mock/server.cjs
```

Open `http://127.0.0.1:8787` and sign in with the mock password `demo`. The mock serves
the real dashboard with simulated phone responses and does not require the Android SDK or
an emulator. Run the dashboard tests with:

```sh
node --test tests/dashboard-redesign.test.cjs
node --test tests/ipcam-dashboard.test.cjs
node --test tests/dashboard-i18n.test.cjs
```

See [the dashboard mock guide](tests/dashboard-mock/README.md) for optional browser checks.
Use a device or emulator to verify Android-specific behavior.

### Android app setup

1. Install JDK 21 or newer, Go, the Android SDK and Android NDK. Set `ANDROID_NDK_HOME`.
2. Run `native/build-all.sh` to build bundled native binaries into
   `app/src/main/jniLibs/` (this directory is generated and ignored by Git).
3. Run `./gradlew assembleDebug` and install the APK for the target device or emulator ABI.

An x86_64 emulator with KVM is useful for fast iteration. For example,
`adb forward tcp:8800 tcp:8800` forwards the dashboard port to your computer. Emulator
MediaCodec is software-based, so verify hardware-transcoding performance on a real phone.

On Windows, when the project-local tools are installed, run:

```powershell
. .\tools\dev.ps1
.\gradlew.bat assembleDebug testDebugUnitTest lintDebug
node tests/ipcam-dashboard.test.cjs
```

The tools are kept in the ignored `.tools` folder. `tools/dev.ps1` selects them for the
current PowerShell session. Native build scripts have platform-specific requirements; use
Linux or WSL for scripts that require the Linux NDK and compiler toolchain. For Kotlin or
dashboard-only changes, matching release binaries may be used locally, but do not use cached
binaries to validate changes to native sources.

Debug APKs use a local debug signing key. Updating an installed release while preserving its
data requires the original release signing key. Do not uninstall an existing installation to
work around a signing mismatch.

## Code layout

| Path | Purpose |
| --- | --- |
| `app/src/main/java/dev/homedroid/` | Android app, service, supervisor and dashboard integration |
| `app/src/main/assets/apps.json` | Self-hosted app/module catalog |
| `app/src/main/assets/dashboard.html` | Web dashboard |
| `app/src/main/res/` | Android resources and language catalogues |
| `native/` | Native build scripts, SSH server and upstream patches |
| `docs/` | Guides, protocol notes, security reviews and release notes |
| `tests/` | Automated tests and dashboard mocks |

Keep changes focused and avoid adding third-party UI dependencies. Preserve the existing
architecture and follow the surrounding code style.

## Adding or changing a catalog module

A simple single-process app can use an entry similar to:

```json
{
  "id": "myapp",
  "name": "My App",
  "description": "A short description",
  "port": 1234,
  "size": "about 50 MB",
  "install": "apk add --no-cache myapp",
  "uninstall": "apk del myapp",
  "run": ["/usr/bin/myapp", "--port", "1234"],
  "env": {},
  "storage": {"path": "/var/lib/myapp/files", "label": "Files"}
}
```

For multi-process or container-based modules, study the existing entries in
`app/src/main/assets/apps.json` and follow their `images`, `services`, `arches`,
`binds` and secret-handling patterns. Do not expose a service port before its first-run
authentication or other required setup is complete. Keep secrets out of logs and test
fixtures.

Android app sandbox limitations matter: hard links and some Linux kernel interfaces are not
available as they would be on a normal Linux host. Check existing module definitions for
workarounds such as `sysvipc` and safe bind paths.

## Translations

English is the source language. When changing user-visible text, update the relevant
catalogues and preserve matching keys, placeholders and plural forms. See
[Localization (i18n)](docs/i18n.md). Translated README files should describe the current
HomeDroid Next fork rather than an older upstream release.

## Pull requests

- Keep each change focused and explain the user-visible effect.
- Describe the tests you ran and their results. Include device model and Android version
  when testing on hardware.
- Add or update regression tests for behavior changes where practical.
- Update the changelog and relevant documentation when behavior or supported features change.
- For upstream-project patches, place unified diffs under `native/patches/` and explain
  why the patch is needed.
- Do not include generated build outputs, local secrets, signing material or unrelated
  formatting changes.

By submitting a contribution, you agree that your changes may be distributed under the
repository's applicable license.