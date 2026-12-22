'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('every README language documents the current HomeDroid Next additions', () => {
  const requirements = {
    'README.md': [
      'IPCam capture management', 'Backup management', 'Updater:',
      'MacroPads:', 'Polyfin media server', 'Release pipeline',
      'docs/releases/v2.0.2-1.md', 'Upstream 2.0.2 improvements',
    ],
    'README.tr.md': [
      'IPCam kayıt yönetimi', 'Yedekleme yönetimi', 'Güncelleyici:',
      'MacroPads:', 'Polyfin medya sunucusu', 'Release sistemi',
      'docs/releases/v2.0.2-1.md', 'Upstream 2.0.2 düzeltmeleri', '| `polyfin` | 250–500 MB | orta |',
    ],
    'README.ar.md': [
      'إدارة تسجيلات IPCam', 'إدارة النسخ الاحتياطية', 'محدّث التطبيق',
      'MacroPads', 'خادم Polyfin', 'نظام الإصدارات',
      'docs/releases/v2.0.2-1.md', 'يتضمن الإصدار أيضاً تحسينات Homedroid 2.0.2 الأساسية',
    ],
    'README.zh-TW.md': [
      'IPCam 錄影管理', '備份管理', '應用程式更新器',
      'MacroPads', 'Polyfin 媒體伺服器', '發行流程',
      'docs/releases/v2.0.2-1.md', '本版本也包含上游 Homedroid 2.0.2 改進',
    ],
  };

  for (const [file, phrases] of Object.entries(requirements)) {
    const content = read(file);
    for (const phrase of phrases) {
      assert.ok(content.includes(phrase), `${file} is missing Next-specific README content: ${phrase}`);
    }
  }
});
