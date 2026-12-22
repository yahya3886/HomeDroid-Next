<p align="center">
  <img src="docs/logo/homedroid-logo-dark.svg" alt="شعار HomeDroid" width="360">
</p>

# HomeDroid Next

<p align="center">
  **امتداد مجتمعي لمشروع Homedroid يركّز على إضافات HomeDroid Next.**
</p>

**[English](README.md) · [繁體中文（台灣）](README.zh-TW.md) · [Türkçe](README.tr.md)**

## ما هو HomeDroid Next؟

HomeDroid Next هو إصدار متفرع يحافظ عليه المجتمع من [Homedroid](https://github.com/sudiptacmd/homedroid)، الذي أنشأه [Sudipta Goswami](https://github.com/sudiptacmd). يحتفظ بأساس المشروع الأصلي لتشغيل خادم منزلي على Android، وتركّز هذه الصفحة على الإضافات والتغييرات التي يتولى Next صيانتها. لا يتطلب التشغيل العادي صلاحيات root.

## ميزات خاصة بـ Next

- **إدارة تسجيلات IPCam:** حذف الصور ومقاطع الفيديو والتسجيلات الصوتية المكتملة بشكل فردي من لوحة الويب بعد التأكيد.
- **Backup Manager:** حذف أرشيفات النسخ الاحتياطي المحددة يدوياً بعد التأكيد.
- **محدّث Next:** التحقق من إصدارات HomeDroid Next واختيار APK المناسب لمعمارية الجهاز ودعم أسماء ملفات APK القديمة والحالية.
- **تعريب MacroPads:** عرض اسم التطبيق بلغات التطبيق المدعومة.
- **تكامل Polyfin مع الكتالوج:** تثبيت Polyfin على ARM64 وAMD64 باستخدام PostgreSQL المدمج وتخزين دائم للوسائط. يظهر رمز إعداد أول مدير في لوحة HomeDroid على الويب.
- **نظام الإصدارات:** بناء APK للمعماريات المدعومة وتوقيعه بمفتاح الإصدار الدائم ونشر ملفات تحقق SHA-256.
- **تحسينات تشغيل الخدمات:** دعم هوية مستخدم اختيارية دون root وذاكرة مشتركة خاصة لبعض الخدمات.

## الأساس الموروث من upstream

لوحة التحكم وكتالوج التطبيقات وبيئة تشغيل الخدمات والتكاملات الموروثة من Homedroid هي وظائف من المشروع الأصلي، وليست ميزات أصلية لـ Next. يتضمن Next أيضاً إصلاحات upstream 2.0.2، ومنها ذاكرة مشتركة خاصة بكل وحدة، وتحسين فحص النشر التلقائي عبر Git، وتوافق Valkey/Lua مع Immich وRomm، وعزل أخطاء اتصالات HTTP/TLS، وتحسينات Battery Guard، وإصلاحات التنقل واختيار اللغة على الهاتف.

للوظائف والوثائق الأصلية، راجع [مستودع Homedroid](https://github.com/sudiptacmd/homedroid).

## التنزيل والمتطلبات

نزّل ملفات APK من [إصدارات HomeDroid Next](https://github.com/yahya3886/HomeDroid-Next/releases).

- Android 8.0 (API 26) أو أحدث.
- يُنصح بمعمارية ARM64 للحصول على توافق أوسع.
- تعتمد احتياجات التخزين والذاكرة والمعالج على الخدمات المثبتة.
- لا يتطلب التشغيل العادي root؛ وقد تستخدم بعض التكاملات المتقدمة الاختيارية صلاحيات root.

يحتاج Polyfin عادةً إلى نحو **250–500 MB من الذاكرة**، وقد يختلف ذلك حسب حجم المكتبة وحمل العمل.

## البناء والاختبار

المتطلبات: JDK 17 أو أحدث، وAndroid SDK/NDK، وGo 1.23 أو أحدث للمكونات الأصلية.

    tools/setup-dev.sh --ndk --go
    source tools/dev.sh
    native/build-all.sh
    ./gradlew assembleRelease

لتشغيل الفحوصات:

    node --test tests/*.test.cjs
    ./gradlew testDebugUnitTest lintDebug

لتوقيع إصدارك، انسخ keystore.properties.example إلى keystore.properties وأدخل بيانات التوقيع الخاصة بك. لا ترفع مفاتيح التوقيع أو كلمات المرور إلى المستودع.

## وثائق Next

- [ملاحظات إصدار HomeDroid Next 2.0.2-1](docs/releases/v2.0.2-1.md)
- [سجل التغييرات](CHANGELOG.md)
- [دليل المساهمة](CONTRIBUTING.md)
- [دليل الأذونات](docs/permissions.md)
- [مكونات الطرف الثالث والتراخيص](THIRD_PARTY.md)

## الشكر والترخيص

يعتمد HomeDroid Next على [Homedroid](https://github.com/sudiptacmd/homedroid) من Sudipta Goswami والمساهمين. يوزّع هذا الفرع بموجب [GNU GPL v3.0](LICENSE). تحتفظ مكونات الطرف الثالث بتراخيصها الخاصة؛ راجع [THIRD_PARTY.md](THIRD_PARTY.md).
