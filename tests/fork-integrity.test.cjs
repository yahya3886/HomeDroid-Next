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

test('release notes extract the versioned changelog section and it contains changes', () => {
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/build.yml'), 'utf8');
  const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
  const gradle = fs.readFileSync(path.join(root, 'app/build.gradle.kts'), 'utf8');
  assert.match(workflow, /awk -v version="\$version"/, 'release workflow must select the changelog section matching the APK version');
  const version = gradle.match(/versionName = "([^"]+)"/)?.[1];
  assert.ok(version, 'app versionName must be declared');
  const heading = `### ${version}`;
  const start = changelog.indexOf(heading);
  const nextHeading = changelog.indexOf('\\n### ', start + heading.length);
  const nextSection = changelog.indexOf('\\n## ', start + heading.length);
  const ends = [nextHeading, nextSection].filter(index => index >= 0);
  const end = ends.length ? Math.min(...ends) : changelog.length;
  assert.ok(start >= 0 && end > start, `changelog must contain a bounded ${version} section`);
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


test('Polyfin is available in the app catalog with persistent embedded-database storage', () => {
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'app/src/main/assets/apps.json'), 'utf8'));
  const polyfin = catalog.find(app => app.id === 'polyfin');
  assert.ok(polyfin, 'Polyfin must be present in the app catalog');
  assert.equal(polyfin.port, 8097);
  assert.deepEqual(polyfin.arches, ['arm64', 'amd64']);
  assert.equal(polyfin.images.server, 'ghcr.io/moodiness/polyfin:0.119.0');
  assert.equal(polyfin.services[0].env.POLYFIN_DATABASE, 'embedded');
  assert.equal(polyfin.services[0].user, '65532:65532');
  assert.equal(polyfin.services[0].sysvipc, true, 'embedded PostgreSQL requires System V IPC emulation');
  assert.equal(polyfin.noticePattern?.source, 'setup_code=([A-Z0-9-]+)');
  assert.match(polyfin.noticeText, /first administrator setup code.*\/admin\//i);
  assert.deepEqual(polyfin.services[0].run, ['/polyfin', 'serve'], 'run Polyfin directly because Tini terminal process-group setup is incompatible with the proot supervisor');
  assert.deepEqual(polyfin.services[0].binds, [['@data/polyfin', '/data'], ['@storage', '/media']]);
});

test('beta releases are published as pre-releases, not latest stable releases', () => {
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/build.yml'), 'utf8');
  const gradle = fs.readFileSync(path.join(root, 'app/build.gradle.kts'), 'utf8');
  assert.ok(gradle.includes('versionCode = 20017'));
  assert.ok(gradle.includes('versionName = "2.0.1-3-beta.5"'));
  assert.ok(workflow.includes('if [[ "$TAG" == *-beta* ]]'));
  assert.ok(workflow.includes('release_flags=(--prerelease)'));
  assert.ok(workflow.includes('release_flags=(--latest)'));
});
