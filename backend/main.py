import asyncio
import json

from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware

from collector import collect_metrics
from processes import get_process_list, get_process_metrics
from analyzer import analyze

app = FastAPI(title="SystemPulse Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/api/processes")
def list_processes():
    return get_process_list(limit=30)


@app.websocket("/ws/system-realtime")
async def websocket_system_realtime(websocket: WebSocket):
    await websocket.accept()
    watched_pid: list = [None]  # list for mutable closure
    stop_event = asyncio.Event()

    async def sender():
        try:
            while not stop_event.is_set():
                metrics = collect_metrics()
                pid = watched_pid[0]
                process = get_process_metrics(pid) if pid is not None else None
                insights = analyze(metrics, process)
                payload = {**metrics, 'process': process, 'insights': insights}
                await websocket.send_text(json.dumps(payload))
                await asyncio.sleep(1)
        except Exception:
            pass
        finally:
            stop_event.set()

    async def receiver():
        try:
            async for message in websocket.iter_text():
                if stop_event.is_set():
                    break
                try:
                    data = json.loads(message)
                    if data.get('action') == 'watch':
                        watched_pid[0] = data.get('pid')
                    elif data.get('action') == 'unwatch':
                        watched_pid[0] = None
                except (json.JSONDecodeError, Exception):
                    pass
        except Exception:
            pass
        finally:
            stop_event.set()

    await asyncio.gather(sender(), receiver(), return_exceptions=True)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
