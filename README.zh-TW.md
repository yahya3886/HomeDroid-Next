> **翻譯說明：** 本頁為 HomeDroid Next 的繁體中文專案介紹。最新技術細節可能會先更新於英文版，必要時請參閱[英文 README](README.md)。

<p align="center">
  <img src="docs/logo/homedroid-logo-dark.svg" alt="HomeDroid 標誌" width="440">
</p>

# HomeDroid Next

<p align="center">
  **將閒置的 Android 手機變成自架家用伺服器。**
</p>

**[English](README.md) · [العربية](README.ar.md) · [繁體中文（台灣）](README.zh-TW.md) · [Türkçe](README.tr.md)**

HomeDroid Next 是由社群維護的 [Homedroid](https://github.com/sudiptacmd/homedroid) 分支版本。Homedroid 最初由 [Sudipta Goswami](https://github.com/sudiptacmd) 開發。HomeDroid Next 延續原專案，讓你能將閒置 Android 手機當作小型家用伺服器，並透過網頁控制台管理服務。這是社群維護的衍生專案，並非原始上游專案本身。

## 專案簡介

安裝應用程式、啟動伺服器，再透過可信任網路中的瀏覽器開啟控制台。一般操作不需要 root，也不必讓桌上型電腦全天候運作。

## 功能

- **網頁控制台：** 管理服務、檔案、設定與伺服器狀態。
- **媒體伺服器：** 在相容裝置上執行 Jellyfin 或 Polyfin。
- **相片備份：** 使用 Immich 備份相片與影片。
- **智慧家庭：** 支援 Home Assistant、MQTT 與 Node-RED。
- **檔案存取：** 透過控制台、SSH 和 SFTP 管理及傳輸檔案。
- **網路工具：** 整合 Tailscale、Cloudflare Tunnel 等網路工具。
- **自架服務：** 從應用程式目錄安裝支援的服務。
- **選用 root 整合：** 部分進階功能可選擇啟用 root；一般操作不需要 root。

## HomeDroid Next 新增項目

- **IPCam 錄影管理：** 可在網頁控制台中逐一刪除已完成拍攝的照片、影片與音訊檔案，並要求確認。
- **備份管理：** 可在確認後，從 Backup Manager 手動刪除指定備份檔案。
- **應用程式更新器：** 檢查 HomeDroid Next 自己的版本，依裝置 ABI 選擇正確 APK，並相容新舊版 APK 檔名。
- **MacroPads：** 將應用程式名稱翻譯為支援的應用程式語言。
- **Polyfin 媒體伺服器：** 支援在 ARM64 與 AMD64 裝置安裝 Polyfin，使用內建 PostgreSQL 與持久化媒體儲存空間；首次建立管理員所需的設定碼會顯示在 HomeDroid 網頁控制台。
- **發行流程：** 使用專案永久簽署金鑰，為支援的架構發布 APK，並提供 SHA-256 校驗檔。
- **專案文件：** 維護服務記憶體／CPU 使用量估算，以及 HomeDroid Next 專屬的設定與版本資訊。

本版本也包含上游 Homedroid 2.0.2 改進：為 YTPTube 與 Python 多程序提供各模組專屬的 `/dev/shm`、改善網路切換後的 Git 自動重新部署、修正舊版 Alpine 上 Immich/Romm 的 Valkey/Lua 相容性、加強 HTTP/TLS 連線錯誤處理、改善 Battery Guard 充電控制，以及修正行動版導覽與語言選擇器。

詳細內容請參閱 [HomeDroid Next 2.0.2-1 版本說明](docs/releases/v2.0.2-1.md)與[變更紀錄](CHANGELOG.md)。

## 系統需求

- Android 8.0（API 26）或更新版本。
- 建議使用 ARM64 手機，以取得較廣泛的服務相容性。
- 依要執行的服務準備足夠的記憶體與儲存空間。
- 穩定的網路連線。

不同服務可能需要更高規格或 64 位元裝置。實際效能會依手機硬體與服務負載而異。

## 下載與安裝

可用的 APK 與安裝說明請見 [GitHub Releases](https://github.com/yahya3886/HomeDroid-Next/releases)。如需從原始碼建置，請參閱 [GitHub 專案](https://github.com/yahya3886/HomeDroid-Next)。

## 安全與隱私

請在可信任的網路環境中使用控制台，設定強密碼，並在完成驗證與安全存取設定前，不要將服務公開至網際網路。回報問題時，請勿分享含有密碼、權杖或個人資料的記錄。

## 參與貢獻與回報問題

歡迎回報錯誤、提供裝置相容性資訊及提交改進。請使用 [HomeDroid Next 問題追蹤頁面](https://github.com/yahya3886/HomeDroid-Next/issues)，並先移除報告中的密碼、權杖及私人資訊。

## 授權與致謝

HomeDroid Next 建立於原始 Homedroid 專案之上，並保留對原專案及其作者的致謝。授權資訊與第三方元件請參閱 [LICENSE](LICENSE) 和 [THIRD_PARTY.md](THIRD_PARTY.md)。