> **Çeviri notu:** Bu sayfa HomeDroid Next'in Türkçe proje tanıtımıdır. En güncel teknik ayrıntılar önce İngilizce README'de yayımlanabilir; gerektiğinde [İngilizce README'ye](README.md) başvurun.

<p align="center">
  <img src="docs/logo/homedroid-logo-dark.svg" alt="HomeDroid logosu" width="440">
</p>

# HomeDroid Next

<p align="center">
  **Eski bir Android telefonu kendi ev sunucunuza dönüştürün.**
</p>

**[English](README.md) · [العربية](README.ar.md) · [繁體中文（台灣）](README.zh-TW.md) · [Türkçe](README.tr.md)**

HomeDroid Next, [Sudipta Goswami](https://github.com/sudiptacmd) tarafından oluşturulan [Homedroid](https://github.com/sudiptacmd/homedroid) projesinin topluluk tarafından sürdürülen bir fork'udur. Kullanılmayan bir Android telefonu küçük bir ev sunucusuna dönüştürmenizi ve hizmetleri web kontrol panelinden yönetmenizi sağlar. Bu proje, orijinal upstream projesi değil, onun üzerine geliştirilmiş topluluk sürümüdür.

## Genel bakış

Uygulamayı yükleyin, sunucuyu başlatın ve kontrol panelini güvenilir ağınızdaki bir tarayıcıdan açın. Normal kullanım için root erişimi veya sürekli açık bir masaüstü bilgisayar gerekmez.

## HomeDroid Next yenilikleri

HomeDroid Next, upstream Homedroid 2.0.2 temel alınarak geliştirilen topluluk sürümüdür. Next'e özgü başlıca eklemeler:

- **IPCam kayıt yönetimi:** Kontrol panelinden çekilmiş fotoğraf, video ve ses dosyalarını onay adımıyla tek tek silme.
- **Yedekleme yönetimi:** Backup Manager üzerinden seçilen yedek arşivlerini onaydan sonra elle silme.
- **Güncelleyici:** HomeDroid Next'in kendi sürümlerini kontrol etme, cihaza uygun APK mimarisini seçme ve eski/yeni APK dosya adlarını destekleme.
- **MacroPads:** Uygulama başlığını desteklenen uygulama dillerine çevirme.
- **Polyfin medya sunucusu:** Yerleşik PostgreSQL veritabanı ve kalıcı medya depolamasıyla ARM64 ve AMD64 cihazlara Polyfin yükleme. İlk yönetici kurulum kodu HomeDroid web kontrol panelinde gösterilir.
- **Release sistemi:** Desteklenen mimariler için kalıcı release imzalama anahtarı ve SHA-256 kontrol dosyasıyla APK yayımlama.
- **Proje belgeleri:** Hizmetlerin bellek/CPU tahminlerini ve Next'e özgü kurulum/sürüm bilgilerini güncel tutma.

Upstream 2.0.2 düzeltmeleri de dahildir: YTPTube ve Python multiprocessing için modüllere özel `/dev/shm`, ağ değişikliklerinden sonra daha güvenilir Git otomatik yeniden dağıtımı, eski Alpine sürümlerinde Immich/Romm Valkey-Lua uyumluluğu, daha güvenli HTTP/TLS bağlantı yönetimi, Battery Guard şarj kontrolü iyileştirmeleri ve mobil gezinme/dil seçici düzeltmeleri.

Ayrıntılar için [HomeDroid Next 2.0.2-1 sürüm notlarına](docs/releases/v2.0.2-1.md) ve [değişiklik günlüğüne](CHANGELOG.md) bakın.

## Özellikler

- **Web kontrol paneli** — Hizmetleri, dosyaları, ayarları, sunucu durumunu ve güncellemeleri tarayıcıdan yönetin.
- **Dosya erişimi** — Kontrol paneli, SSH ve SFTP ile dosya aktarın ve yönetin.
- **Medya sunucuları** — Medya kitaplığınızı yayınlamak için Jellyfin veya Polyfin çalıştırın.
- **Fotoğraf yedekleme** — Fotoğraf ve videolarınızı yedeklemek için Immich barındırın.
- **Ev otomasyonu** — Home Assistant, MQTT, Node-RED ve diğer araçları çalıştırın.
- **Ağ özellikleri** — Tailscale, Cloudflare Tunnel, DNS araçları, port yönlendirme ve Wake-on-LAN kullanın.
- **Kendi sunucunuzda barındırılan uygulamalar** — Desteklenen hizmetleri uygulama kataloğundan yükleyin.
- **Yerel yapay zekâ** — Uyumlu cihazlarda desteklenen yerel AI araçlarını çalıştırın.
- **İsteğe bağlı root entegrasyonları** — Bazı gelişmiş özellikler açıkça etkinleştirildiğinde root kullanabilir; normal kullanım root gerektirmez.

Özelliklerin kullanılabilirliği telefonun Android sürümüne, işlemci mimarisine, belleğine, depolama alanına ve her hizmetin gereksinimlerine bağlıdır. Bazı hizmetler 64 bit cihaz gerektirir.

## Ekran görüntüleri

<p align="center">
  <img src="docs/screenshots/dashboard-overview-dark.png" alt="HomeDroid web kontrol paneli koyu tema" width="900">
</p>

## Hızlı başlangıç

1. Uygun bir APK yayımlandığında [Releases](https://github.com/yahya3886/HomeDroid-Next/releases) sayfasından indirin ve yükleyin.
2. Uygulamayı açıp sunucuyu başlatın.
3. Uygulamada gösterilen kontrol paneli adresini kopyalayın.
4. Aynı güvenilir ağdaki bir tarayıcıda bu adresi açın.
5. Kullanmak istediğiniz hizmetleri yükleyip yapılandırın.

Telefonun havalandırmasının engellenmediğinden ve pilinin sağlıklı olduğundan emin olun. Android'in sunucuyu arka planda durdurmaması için pil ayarlarını da kontrol edin.

## Gereksinimler

- **Android 8.0 (API 26) veya üzeri.**
- En geniş hizmet uyumluluğu için ARM64 telefon önerilir.
- Uygulama, indirilen hizmetler ve verileriniz için yeterli boş depolama alanı.
- Hizmetleri indirmek ve kullanmak için kararlı bir ağ bağlantısı.

Bazı hizmetlerin gereksinimleri daha yüksek olabilir. Yüklemeden önce ilgili kurulum kılavuzlarını kontrol edin.

## Kaynak koddan derleme

### Gereksinimler

- JDK 17 veya üzeri (CI, JDK 21 kullanır).
- Android SDK ve gerekli Android derleme araçları.
- Yerel bileşenler için Android NDK.
- Yerel derlemeler için Go 1.23 veya üzeri.

### Derleme

Linux veya macOS üzerinde depo, geliştirme ortamı kurulum yardımcıları içerir:

```sh
tools/setup-dev.sh --ndk --go
source tools/dev.sh
native/build-all.sh
./gradlew assembleRelease
```

Otomatik kontrolleri çalıştırmak için:

```sh
node --test tests/*.test.cjs
./gradlew testDebugUnitTest lintDebug
```

Release APK dosyaları şu dizinde oluşturulur:

```
app/build/outputs/apk/release/
```

APK dosyalarını başarılı [GitHub Actions derlemelerinin](https://github.com/yahya3886/HomeDroid-Next/actions/workflows/build.yml) çıktılarından da indirebilirsiniz.

Kendi anahtarınızla release imzalamak için `keystore.properties.example` dosyasını `keystore.properties` olarak kopyalayıp imzalama bilgilerinizi girin. Keystore dosyanızı veya parolalarınızı asla depoya eklemeyin.

## Kaynak kullanımı tahminleri

Bunlar tipik boşta veya hafif kullanım bellek tahminleridir; gerçek kullanım iş yüküne ve cihaza göre değişir. CPU sütunu, hizmet yoğun çalışırken beklenen yükü gösterir.

| Hizmet | Bellek | Yoğun kullanımda CPU |
|---|---:|---|
| `ssh` | yaklaşık 10 MB | düşük |
| `web` | 40–60 MB | düşük |
| `tunnel` | 30–60 MB | düşük |
| `tailscale` | 40–80 MB | orta |
| `camera` | 50–120 MB | orta |
| `ai` | model boyutu + 0,3–1 GB | yüksek |
| `wol` | 1 MB altı | düşük |
| `ir` | 1 MB altı | düşük |
| `battery` | 1 MB altı | düşük |
| `repeater` | 10–30 MB | orta |
| `network` | yaklaşık 5 MB | düşük |
| `jellyfin` | 200–450 MB | yüksek |
| `polyfin` | 250–500 MB | orta |
| `audiobookshelf` | 115–125 MB | düşük |
| `qbittorrent` | 40–150 MB | orta |
| `aria2` | 10–30 MB | düşük |
| `prowlarr` | 150–200 MB | düşük |
| `solver` | boşta 20–40 MB, kontrol sırasında 100–250 MB | orta |
| `radarr` | 180–300 MB | düşük |
| `sonarr` | 200–300 MB | düşük |
| `seerr` | 190–300 MB | düşük |
| `homeassistant` | 300–500 MB | orta |
| `mosquitto` | 5–15 MB | düşük |
| `immich` | 0,8–1,5 GB | yüksek |
| `adguard` | 40–100 MB | düşük |
| `stalwart` | 80–200 MB | düşük |
| `syncthing` | 40–150 MB | orta |
| `vaultwarden` | 30–90 MB | düşük |
| `minecraft` | 1 GB'a kadar heap + Java ek yükü | yüksek |
| `filex` | 70–200 MB | orta |
| `n8n` | 400–650 MB | orta |
| `node-red` | 110–150 MB | düşük |
| `romm` | 450–800 MB | orta |
| `fireshare` | 200–400 MB | orta |
| `opentubex-sync` | 20–40 MB | düşük |
| `ytptube` | 135–400 MB | orta |
| `opencode` | 340–600 MB | orta |
| `brightbean` | 220–450 MB | orta |

## Güvenlik ve gizlilik

- Uygulamanın temel özellikleri root olmadan çalışacak şekilde tasarlanmıştır.
- Kontrol paneli parolalarınızı koruyun ve hizmetleri yalnızca güvendiğiniz ağlara ve kişilere açın.
- Kontrol panelinin yerel ağ adresi HTTP kullanabilir; uzaktan bağlantılar için doğru yapılandırılmış şifreli erişim yöntemi kullanın.
- İsteğe bağlı özellikleri etkinleştirmeden önce izinleri ve hizmetlerin ağ erişimini gözden geçirin.
- Özel anahtarları, parolaları, erişim belirteçlerini, imzalama dosyalarını veya cihazınızı tanımlayabilecek tanılama verilerini yayımlamayın.

Daha fazla bilgi için [izinler kılavuzuna](docs/permissions.md) ve güvenlik belgelerine bakın.

## Belgeler

- [Katkıda bulunma rehberi](CONTRIBUTING.md)
- [Değişiklik günlüğü](CHANGELOG.md)
- [Üçüncü taraf bileşenler ve lisanslar](THIRD_PARTY.md)
- [Belgeler dizini](docs/)
- [Upstream Homedroid projesi](https://github.com/sudiptacmd/homedroid)

## Katkıda bulunma

Hata bildirimleri, belge iyileştirmeleri, testler ve kod katkıları memnuniyetle karşılanır. Değişiklik yapmadan önce:

1. [CONTRIBUTING.md](CONTRIBUTING.md) ve [AGENTS.md](AGENTS.md) dosyalarını okuyun.
2. Değişiklikleri odaklı tutun ve mevcut mimariye uyun.
3. Davranış değişiklikleri için ilgili testleri ekleyin veya güncelleyin.
4. İlgili olduğunda Android sürümünü ve cihaz mimarisini de belirterek yaptığınız testleri açıklayın.

## Teşekkür ve lisans

HomeDroid Next, **Sudipta Goswami** ve katkıda bulunanların geliştirdiği [Homedroid](https://github.com/sudiptacmd/homedroid) projesini temel alır. Upstream proje ve bu fork [GNU General Public License v3.0](LICENSE) kapsamında dağıtılır.

Paketlenen üçüncü taraf bileşenler kendi lisanslarını korur. Ayrıntılar için [THIRD_PARTY.md](THIRD_PARTY.md) dosyasına bakın.
