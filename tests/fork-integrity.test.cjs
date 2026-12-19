'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

test('main APK build compiles every ABI packaged by Gradle', () => {
  const gradle = fs.readFileSync(path.join(root, 'app/build.gradle.kts'), 'utf8');
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/build.yml'), 'utf8');
  const packaged = [...gradle.matchAll(/include\(([^)]*)\)/g)]
    .flatMap(([, list]) => [...list.matchAll(/"([^"]+)"/g)].map(([, abi]) => abi));
  const configured = workflow.match(/^  ABIS: (.+)$/m);
  assert.ok(configured, 'build workflow must declare native ABIs');
  const built = new Set(configured[1].trim().split(/\s+/));
  for (const abi of packaged) assert.ok(built.has(abi), `${abi} is packaged but native binaries are not built on main`);
});

test('release notes extract the actual Unreleased section and it contains changes', () => {
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/build.yml'), 'utf8');
  const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
  assert.match(workflow, /awk '\/\^### Unreleased\$\//);
  const start = changelog.indexOf('### Unreleased');
  const end = changelog.indexOf('\n## Inherited upstream history', start);
  assert.ok(start >= 0 && end > start, 'changelog must have a bounded Unreleased section');
  const section = changelog.slice(start, end);
  assert.match(section, /IPCam/);
  assert.match(section, /Backup Manager/);
  assert.doesNotMatch(section, /Added the Node-RED module/i, 'inherited Node-RED must not be presented as a Next addition');
});

test('the app updater targets this fork and release assets match its ABI and checksum contract', () => {
  const updater = fs.readFileSync(path.join(root, 'app/src/main/java/dev/homedroid/Updater.kt'), 'utf8');
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/build.yml'), 'utf8');
  assert.ok(updater.includes('private const val REPO = "yahya3886/HomeDroid-Next"'));
  assert.ok(workflow.includes('homedroid-$version-$abi.apk'));
  assert.ok(workflow.includes('sha256sum homedroid-*.apk > SHA256SUMS'));
  assert.ok(workflow.includes('gh release upload "$TAG" dist/*.apk dist/SHA256SUMS --clobber'));
  assert.ok(workflow.includes('gh release create "$TAG" dist/*.apk dist/SHA256SUMS --title'));
  assert.ok(workflow.includes('HOMEDROID_KEYSTORE_B64: ${{ secrets.HOMEDROID_KEYSTORE_B64 }}'));
  assert.ok(workflow.includes('Build signed APKs'));
  assert.ok(workflow.includes('release signing secrets are missing'));
});
