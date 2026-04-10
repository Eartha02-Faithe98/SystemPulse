# SystemPulse

A real-time system monitoring dashboard built with FastAPI and React.

Monitor CPU, RAM, disk I/O, network, and per-process metrics through a live web interface powered by WebSocket.

## Tech Stack

- **Backend:** Python 3.13, FastAPI, uvicorn, psutil
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, ECharts

## Prerequisites

- Python 3.10+
- Node.js 18+

## Getting Started

### Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

The backend API runs at `http://localhost:8000` and WebSocket at `ws://localhost:8000/ws/metrics`.

## Project Structure

```
SystemPulse/
├── backend/
│   ├── main.py          # FastAPI server & WebSocket handler
│   ├── collector.py     # System metrics collection
│   ├── analyzer.py      # Anomaly detection & insights
│   ├── processes.py     # Process enumeration
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/  # React components
    │   ├── hooks/       # Custom hooks (WebSocket management)
    │   └── types/       # TypeScript interfaces
    ├── package.json
    └── vite.config.ts
```

## License

MIT
