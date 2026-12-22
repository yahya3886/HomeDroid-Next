<p align="center">
  <img src="docs/logo/homedroid-logo-dark.svg" alt="HomeDroid logosu" width="360">
</p>

# HomeDroid Next

<p align="center">
  **Homedroid'in topluluk tarafından sürdürülen, Next'e özgü geliştirmelere odaklanan devam sürümü.**
</p>

**[English](README.md) · [العربية](README.ar.md) · [繁體中文（台灣）](README.zh-TW.md)**

## HomeDroid Next nedir?

HomeDroid Next, [Sudipta Goswami](https://github.com/sudiptacmd) tarafından oluşturulan [Homedroid](https://github.com/sudiptacmd/homedroid) projesinin topluluk tarafından sürdürülen fork'udur. Orijinal projenin Android üzerinde ev sunucusu çalıştırma temelini korur; bu README özellikle Next tarafından eklenen ve sürdürülen değişikliklere odaklanır. Normal kullanım root gerektirmez.

## Next'e özgü özellikler

- **IPCam kayıt yönetimi:** Tamamlanmış fotoğraf, video ve ses kayıtlarını web panelinden onayla tek tek silme.
- **Backup Manager:** Seçilen yedek arşivlerini onaydan sonra elle silme.
- **Next güncelleyicisi:** HomeDroid Next sürümlerini kontrol etme, cihaza uygun APK mimarisini seçme ve eski/yeni APK dosya adlarını destekleme.
- **MacroPads yerelleştirmesi:** Uygulama başlığını desteklenen uygulama dillerinde gösterme.
- **Polyfin katalog entegrasyonu:** Yerleşik PostgreSQL veritabanı ve kalıcı medya depolamasıyla ARM64 ve AMD64 cihazlara Polyfin yükleme. İlk yönetici kurulum kodu HomeDroid web panelinde gösterilir.
- **Release sistemi:** Desteklenen mimariler için APK derleme, kalıcı imzalama anahtarıyla imzalama ve SHA-256 kontrol dosyaları yayımlama.
- **Hizmet çalışma zamanı geliştirmeleri:** Bazı hizmetler için isteğe bağlı root olmayan kullanıcı kimliği ve özel paylaşımlı bellek desteği.

## Upstream temeli

Kontrol paneli, uygulama kataloğu, hizmet çalışma zamanı ve Homedroid'den devralınan entegrasyonlar upstream projenin özellikleridir; Next'e ait özgün özellikler olarak sunulmaz. Next ayrıca upstream 2.0.2 düzeltmelerini içerir: modül başına özel paylaşımlı bellek, daha güvenilir Git otomatik dağıtım kontrolü, Immich/Romm Valkey-Lua uyumluluğu, HTTP/TLS bağlantı hata yalıtımı, Battery Guard iyileştirmeleri ve mobil gezinme/dil düzeltmeleri.

Orijinal özellikler ve belgeler için [Homedroid deposuna](https://github.com/sudiptacmd/homedroid) bakın.

## İndirme ve gereksinimler

APK dosyalarını [HomeDroid Next Releases](https://github.com/yahya3886/HomeDroid-Next/releases) sayfasından indirebilirsiniz.

- Android 8.0 (API 26) veya üzeri.
- En geniş uyumluluk için ARM64 önerilir.
- Depolama, bellek ve işlemci gereksinimleri yüklediğiniz hizmetlere bağlıdır.
- Normal kullanım root gerektirmez; bazı isteğe bağlı gelişmiş entegrasyonlar root kullanabilir.

Polyfin için tipik bellek tahmini **250–500 MB** aralığındadır; gerçek kullanım kitaplık boyutuna ve iş yüküne göre değişir.

## Derleme ve test

Gereksinimler: JDK 17+, Android SDK/NDK ve yerel bileşenler için Go 1.23+.

    tools/setup-dev.sh --ndk --go
    source tools/dev.sh
    native/build-all.sh
    ./gradlew assembleRelease

Kontroller:

    node --test tests/*.test.cjs
    ./gradlew testDebugUnitTest lintDebug

Kendi release imzanız için keystore.properties.example dosyasını keystore.properties olarak kopyalayıp imzalama bilgilerinizi girin. İmzalama anahtarlarını veya parolaları depoya eklemeyin.

## Next belgeleri

- [HomeDroid Next 2.0.2-1 sürüm notları](docs/releases/v2.0.2-1.md)
- [Değişiklik günlüğü](CHANGELOG.md)
- [Katkıda bulunma rehberi](CONTRIBUTING.md)
- [İzinler rehberi](docs/permissions.md)
- [Üçüncü taraf bileşenler ve lisanslar](THIRD_PARTY.md)

## Teşekkür ve lisans

HomeDroid Next, Sudipta Goswami ve katkıda bulunanların geliştirdiği [Homedroid](https://github.com/sudiptacmd/homedroid) projesini temel alır. Fork [GNU GPL v3.0](LICENSE) kapsamında dağıtılır. Üçüncü taraf bileşenler kendi lisanslarını korur; ayrıntılar için [THIRD_PARTY.md](THIRD_PARTY.md) dosyasına bakın.
