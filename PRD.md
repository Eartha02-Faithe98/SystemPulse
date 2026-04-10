# Product Requirement Document (PRD) - SystemPulse (系統脈動)

## 1. 執行摘要 (Executive Summary)
SystemPulse 是一款跨平台 (Windows 優先，支援 macOS/Linux) 的「智慧型電腦資源監控與分析工具」。採用 Client-Server 本機架構 (Python 背景收集 + React 網頁儀表板)。不僅提供即時的系統與單一應用程式資源監控，更具備歷史數據追蹤與智慧異常診斷(如 Memory Leak、過熱降頻)功能。

## 2. 目標受眾 (Target Audience)
* **開發者與工程師：** 需要監控本地端伺服器或應用程式效能瓶頸。
* **高階電腦使用者 (Power Users) / 電競玩家：** 需要監控硬體狀態(如溫度、VRAM)，以確保系統在最佳狀態運行。

## 3. 核心功能需求 (Functional Requirements)

### P0 階段 (MVP 最小可行性產品) - 基礎監控
* **全域系統即時監控：** 透過 WebSocket 每秒更新 CPU 總使用率、RAM 使用率。
* **即時儀表板：** 透過 Web UI (ECharts) 顯示跳動的即時資源折線圖。

### P1 階段 - 深度數據與歷史紀錄
* **進階系統指標：** 增加 Disk (I/O 速度、剩餘空間)、Network (上傳/下載速率、連線數)、GPU (使用率、VRAM、溫度)。
* **單一 Process 監控：** 能列出並排序當下耗用資源前 10 名的應用程式 (PID, Name, CPU%, RAM%)。
* **歷史數據儲存：** 將每分鐘的平均數據存入本地 SQLite 資料庫，保留最近 7 天的歷史紀錄。
* **歷史數據回放：** 儀表板可選擇查看「過去 1 小時」、「過去 24 小時」的資源消耗趨勢圖。

### P2 階段 - 智慧診斷與告警機制
* **異常偵測引擎：**
  * **Memory Leak 偵測：** 特定 Process RAM 使用量連續 X 分鐘持續上升且未釋放。
  * **過熱降頻 (Thermal Throttling)：** CPU/GPU 溫度過高且時脈下降。
  * **異常飆高 (Spike)：** 某平靜的 Process 突然佔滿單核 CPU。
* **智慧告警 UI：** 在網頁端彈出通知，包含「問題名稱」、「觸發原因」與「排解建議」。

## 4. 非功能性需求 (Non-Functional Requirements)
* **極低效能開銷：** Python 後端收集數據的 CPU 佔用率必須小於 1%，RAM 小於 50MB。
* **跨平台相容性：** 必須能透過 PyInstaller 打包成 Windows `.exe`，且底層呼叫需兼容 Linux/macOS。
* **無痛部署：** 使用者不需要額外安裝資料庫或 Web Server，啟動主程式即可開啟瀏覽器查看。

## 5. UI/UX 設計指引
* **風格：** 現代化、暗色系 (Dark Mode) 為主，具備科技感 (可參考 Grafana 或 Netdata 的風格)。
* **版面配置：** * 頂部：四大硬體 (CPU, RAM, GPU, Disk) 的即時進度條與大數字。
  * 中間：即時動態折線圖 (ECharts)。
  * 底部：Top 10 Process 資源消耗排行榜 (Table)。