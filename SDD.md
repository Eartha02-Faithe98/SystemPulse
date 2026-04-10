# Software Design Document (SDD) - SystemPulse

## 1. 系統架構 (System Architecture)
採用前後端分離的本機 Client-Server 架構：
* **Backend (Agent):** 負責收集本機 OS 硬體數據、執行異常判斷邏輯，並提供 WebSocket 與 RESTful API。
* **Database:** 本機檔案型資料庫，用於儲存歷史時間序列數據。
* **Frontend (Dashboard):** SPA 單頁應用程式，純靜態網頁，透過 API 與本機 Backend 溝通。

## 2. 技術選型 (Tech Stack)
### 2.1 Backend (Python)
* **核心框架:** FastAPI (非同步高效能、內建 WebSocket 支援)
* **伺服器:** Uvicorn
* **資料收集:** `psutil` (CPU/RAM/Disk/Net/Process), `GPUtil` (NVIDIA GPU 資訊)
* **資料庫:** SQLite3 + SQLAlchemy (ORM)

### 2.2 Frontend (React)
* **核心框架:** React 18 + Vite
* **語言:** JavaScript / TypeScript (強烈建議 TypeScript 以確保資料結構正確)
* **UI/樣式:** Tailwind CSS + Lucide React (Icons)
* **圖表庫:** Apache ECharts (`echarts-for-react`)
* **API 請求:** 原生 `fetch` 或 `axios`, 原生 `WebSocket` API

## 3. API 介面規格 (API Specifications)

### 3.1 WebSocket Endpoints (即時數據)
* **Path:** `ws://localhost:8000/ws/system-realtime`
* **傳輸頻率:** 每 1 秒 (1Hz) 推送一次 JSON。
* **Payload 範例:**
  ```json
  {
    "timestamp": 1684321000,
    "cpu": {"total": 45.2, "cores": [40.1, 50.3, ...]},
    "ram": {"percent": 60.5, "used_gb": 8.5, "total_gb": 16.0},
    "gpu": {"percent": 20.0, "vram_percent": 30.5, "temp_c": 55}
  }