import time
import psutil

# Prime CPU counter on import so first reading is accurate
psutil.cpu_percent(interval=None)


def collect_metrics() -> dict:
    cpu_total = psutil.cpu_percent(interval=None)
    cpu_cores = psutil.cpu_percent(percpu=True, interval=None)

    ram = psutil.virtual_memory()

    return {
        "timestamp": int(time.time()),
        "cpu": {
            "total": cpu_total,
            "cores": cpu_cores,
        },
        "ram": {
            "percent": ram.percent,
            "used_gb": round(ram.used / (1024 ** 3), 2),
            "total_gb": round(ram.total / (1024 ** 3), 2),
        },
        "gpu": None,
    }
