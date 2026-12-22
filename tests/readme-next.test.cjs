'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('all translated READMEs focus on HomeDroid Next additions and credit upstream', () => {
  const requirements = {
    'README.md': [
      "What's specific to Next?", 'IPCam capture management', 'Backup Manager',
      'Next updater', 'MacroPads localization', 'Polyfin catalog integration',
      'Release pipeline', 'Upstream foundation', 'Homedroid repository',
      'docs/releases/v2.0.2-1.md',
    ],
    'README.tr.md': [
      "Next'e özgü özellikler", 'IPCam kayıt yönetimi', 'Backup Manager',
      'Next güncelleyicisi', 'MacroPads yerelleştirmesi', 'Polyfin katalog entegrasyonu',
      'Release sistemi', 'Upstream temeli', 'Homedroid deposu',
      'docs/releases/v2.0.2-1.md', '250–500 MB',
    ],
    'README.ar.md': [
      'ميزات خاصة بـ Next', 'إدارة تسجيلات IPCam', 'Backup Manager',
      'محدّث Next', 'تعريب MacroPads', 'تكامل Polyfin مع الكتالوج',
      'نظام الإصدارات', 'الأساس الموروث من upstream', 'مستودع Homedroid',
      'docs/releases/v2.0.2-1.md',
    ],
    'README.zh-TW.md': [
      'Next 專屬功能', 'IPCam 錄影管理', 'Backup Manager',
      'Next 更新器', 'MacroPads 在地化', 'Polyfin 目錄整合',
      '發行流程', '上游專案基礎', 'Homedroid 專案',
      'docs/releases/v2.0.2-1.md',
    ],
  };

  for (const [file, phrases] of Object.entries(requirements)) {
    const content = read(file);
    for (const phrase of phrases) {
      assert.ok(content.includes(phrase), `${file} is missing Next-focused README content: ${phrase}`);
    }
  }
});
