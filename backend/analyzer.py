from collections import deque
from typing import Optional

# Module-level state — single-user local app, one WebSocket at a time
_ram_history: deque = deque(maxlen=10)
_tracked_pid: Optional[int] = None


def _reset_if_switched(pid: int):
    global _ram_history, _tracked_pid
    if _tracked_pid != pid:
        _ram_history.clear()
        _tracked_pid = pid


def analyze(system_metrics: dict, process_metrics: Optional[dict]) -> list:
    insights = []

    # ── System-level analysis ──────────────────────────────────────────────
    cpu = system_metrics['cpu']['total']
    ram = system_metrics['ram']['percent']

    if cpu >= 90:
        insights.append({
            'level': 'critical',
            'title': '系統 CPU 過載',
            'description': f'CPU 使用率達 {cpu:.1f}%，已接近滿載。',
            'suggestion': '建議關閉非必要的應用程式，或重啟佔用高資源的程序。',
        })
    elif cpu >= 70:
        insights.append({
            'level': 'warning',
            'title': '系統 CPU 偏高',
            'description': f'CPU 使用率為 {cpu:.1f}%。',
            'suggestion': '避免同時執行多個高耗能任務。',
        })

    if ram >= 90:
        insights.append({
            'level': 'critical',
            'title': '系統記憶體不足',
            'description': f'RAM 使用率達 {ram:.1f}%，系統可能已開始使用虛擬記憶體（效能下降）。',
            'suggestion': '立即關閉部分應用程式以釋放記憶體。',
        })
    elif ram >= 80:
        insights.append({
            'level': 'warning',
            'title': '系統記憶體偏高',
            'description': f'RAM 使用率為 {ram:.1f}%。',
            'suggestion': '留意記憶體使用趨勢，避免繼續開啟耗記憶體的程序。',
        })

    # ── Process-level analysis ─────────────────────────────────────────────
    if process_metrics:
        pid = process_metrics['pid']
        _reset_if_switched(pid)

        proc_cpu = process_metrics['cpu_percent']
        proc_ram_mb = process_metrics['ram_mb']
        proc_name = process_metrics['name']

        _ram_history.append(proc_ram_mb)

        if proc_cpu >= 50:
            insights.append({
                'level': 'warning',
                'title': f'程序 CPU 佔用偏高',
                'description': f'{proc_name} 目前佔用 {proc_cpu:.1f}% CPU。',
                'suggestion': '若持續高佔用，考慮重啟此程序。',
            })

        if proc_ram_mb >= 2048:
            insights.append({
                'level': 'warning',
                'title': '程序記憶體佔用偏高',
                'description': f'{proc_name} 使用 {proc_ram_mb:.0f} MB 記憶體（超過 2 GB）。',
                'suggestion': '若非必要，考慮重啟此程序以釋放記憶體。',
            })

        # Memory leak: 8+ points, 7+ consecutive increases, growth > 50 MB
        if len(_ram_history) >= 8:
            history = list(_ram_history)
            increases = sum(1 for i in range(1, len(history)) if history[i] > history[i - 1])
            growth = history[-1] - history[0]
            if increases >= 7 and growth > 50:
                insights.append({
                    'level': 'critical',
                    'title': '疑似 Memory Leak',
                    'description': (
                        f'{proc_name} 記憶體在過去 {len(history)} 秒持續上升'
                        f'（+{growth:.0f} MB，目前 {proc_ram_mb:.0f} MB）。'
                    ),
                    'suggestion': '強烈建議重啟此程序，並檢查程式碼是否有記憶體洩漏問題。',
                })

    # ── All clear ─────────────────────────────────────────────────────────
    if not insights:
        insights.append({
            'level': 'ok',
            'title': '系統運行正常',
            'description': '目前未偵測到任何異常狀況。',
            'suggestion': '',
        })

    return insights
