from typing import Optional
import psutil


def get_process_list(limit: int = 30) -> list:
    """Return top processes sorted by RAM usage."""
    procs = []
    for proc in psutil.process_iter(['pid', 'name', 'cpu_percent', 'memory_info', 'status']):
        try:
            info = proc.info
            if info['memory_info'] is None:
                continue
            mem_mb = info['memory_info'].rss / (1024 * 1024)
            if mem_mb < 1:
                continue
            procs.append({
                'pid': info['pid'],
                'name': info['name'],
                'cpu_percent': round(info['cpu_percent'] or 0.0, 1),
                'ram_mb': round(mem_mb, 1),
                'status': info['status'],
            })
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    procs.sort(key=lambda x: x['ram_mb'], reverse=True)
    return procs[:limit]


def get_process_metrics(pid: int) -> Optional[dict]:
    """Get real-time metrics for a specific PID."""
    try:
        proc = psutil.Process(pid)
        with proc.oneshot():
            cpu = proc.cpu_percent(interval=None)
            mem = proc.memory_info()
            mem_percent = proc.memory_percent()
            name = proc.name()
            status = proc.status()
        return {
            'pid': pid,
            'name': name,
            'cpu_percent': round(cpu, 1),
            'ram_mb': round(mem.rss / (1024 * 1024), 1),
            'ram_percent': round(mem_percent, 2),
            'status': status,
        }
    except (psutil.NoSuchProcess, psutil.AccessDenied):
        return None
