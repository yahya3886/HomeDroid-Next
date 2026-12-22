<p align="center">
  <img src="docs/logo/homedroid-logo-dark.svg" alt="HomeDroid 標誌" width="360">
</p>

# HomeDroid Next

<p align="center">
  **由社群維護、專注於 Next 專屬改進的 Homedroid 延伸版本。**
</p>

**[English](README.md) · [العربية](README.ar.md) · [Türkçe](README.tr.md)**

## HomeDroid Next 是什麼？

HomeDroid Next 是由社群維護的 [Homedroid](https://github.com/sudiptacmd/homedroid) 分支版本。原始專案由 [Sudipta Goswami](https://github.com/sudiptacmd) 建立。Next 延續原專案在 Android 上執行自架家用伺服器的基礎；本頁主要介紹 Next 維護的新增功能與變更。一般操作不需要 root。

## Next 專屬功能

- **IPCam 錄影管理：** 在網頁控制台中逐一刪除已完成的照片、影片與音訊檔案，並要求確認。
- **Backup Manager：** 確認後手動刪除指定的備份封存檔。
- **Next 更新器：** 檢查 HomeDroid Next 發行版本、依裝置 ABI 選擇正確 APK，並支援新舊 APK 檔名。
- **MacroPads 在地化：** 以支援的應用程式語言顯示應用程式名稱。
- **Polyfin 目錄整合：** 支援在 ARM64 與 AMD64 裝置安裝 Polyfin，使用內建 PostgreSQL 與持久化媒體儲存空間；首次管理員設定碼會顯示於 HomeDroid 網頁控制台。
- **發行流程：** 為支援架構建置 APK，使用專案永久簽署金鑰簽署，並發布 SHA-256 校驗檔。
- **服務執行環境改進：** 為特定服務提供選用的非 root 使用者身分與專屬共享記憶體支援。

## 上游專案基礎

控制台、應用程式目錄、服務執行環境，以及從 Homedroid 繼承的整合功能都屬於上游專案基礎，並非 Next 原創功能。Next 也整合了上游 2.0.2 修正，包括每個模組專屬的共享記憶體、更可靠的 Git 自動部署檢查、Immich/Romm 的 Valkey/Lua 相容性、HTTP/TLS 連線錯誤隔離、Battery Guard 改進，以及行動版導覽和語言選擇修正。

原始功能與文件請參閱 [Homedroid 專案](https://github.com/sudiptacmd/homedroid)。

## 下載與需求

請從 [HomeDroid Next Releases](https://github.com/yahya3886/HomeDroid-Next/releases) 下載 APK。

- Android 8.0（API 26）或更新版本。
- 建議使用 ARM64 裝置，以取得較廣泛的服務相容性。
- 儲存空間、記憶體與 CPU 需求取決於安裝的服務。
- 一般操作不需要 root；部分選用進階整合可能使用 root。

Polyfin 通常約需 **250–500 MB 記憶體**，實際用量依媒體庫大小與工作負載而異。

## 建置與測試

需求：JDK 17 以上、Android SDK/NDK，以及用於原生元件的 Go 1.23 以上。

    tools/setup-dev.sh --ndk --go
    source tools/dev.sh
    native/build-all.sh
    ./gradlew assembleRelease

執行檢查：

    node --test tests/*.test.cjs
    ./gradlew testDebugUnitTest lintDebug

若要使用自己的金鑰簽署發行版本，請將 keystore.properties.example 複製為 keystore.properties 並填入簽署資訊。請勿將簽署金鑰或密碼提交至儲存庫。

## Next 文件

- [HomeDroid Next 2.0.2-1 版本說明](docs/releases/v2.0.2-1.md)
- [變更紀錄](CHANGELOG.md)
- [貢獻指南](CONTRIBUTING.md)
- [權限指南](docs/permissions.md)
- [第三方元件與授權](THIRD_PARTY.md)

## 致謝與授權

HomeDroid Next 建立於 Sudipta Goswami 與貢獻者開發的 [Homedroid](https://github.com/sudiptacmd/homedroid) 之上。本分支採用 [GNU GPL v3.0](LICENSE) 授權。第三方元件仍適用各自授權，詳情請參閱 [THIRD_PARTY.md](THIRD_PARTY.md)。
