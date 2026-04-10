import { useState, useEffect, useRef } from 'react'
import { Search, X, ChevronDown, RefreshCw } from 'lucide-react'
import type { ProcessListItem } from '../types/metrics'

interface ProcessSelectorProps {
  selectedPid: number | null
  onSelect: (pid: number | null) => void
}

export function ProcessSelector({ selectedPid, onSelect }: ProcessSelectorProps) {
  const [processes, setProcesses] = useState<ProcessListItem[]>([])
  const [search, setSearch] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const fetchProcesses = async () => {
    setLoading(true)
    try {
      const res = await fetch('http://localhost:8000/api/processes')
      const data: ProcessListItem[] = await res.json()
      setProcesses(data)
    } catch {
      // backend not ready
    } finally {
      setLoading(false)
    }
  }

  const selectedProc = processes.find(p => p.pid === selectedPid)

  const filtered = processes.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    String(p.pid).includes(search)
  )

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [isOpen])

  const handleOpen = () => {
    setIsOpen(prev => !prev)
    if (!isOpen) fetchProcesses()
  }

  const handleSelect = (pid: number) => {
    onSelect(pid)
    setIsOpen(false)
    setSearch('')
  }

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSelect(null)
  }

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger */}
      <button
        onClick={handleOpen}
        className="w-full flex items-center gap-2 bg-gray-800 border border-gray-700 hover:border-gray-500 rounded-lg px-4 py-3 text-sm text-white transition-colors"
      >
        <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <span className="flex-1 text-left truncate">
          {selectedProc
            ? `${selectedProc.name}  ·  PID ${selectedProc.pid}`
            : <span className="text-gray-400">選擇要監測的程序…</span>
          }
        </span>
        {selectedPid !== null
          ? <X className="w-4 h-4 text-gray-400 hover:text-white flex-shrink-0" onClick={handleClear} />
          : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
        }
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full mt-1 w-full bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-20 overflow-hidden">
          {/* Search + refresh */}
          <div className="flex items-center gap-2 p-2 border-b border-gray-700">
            <input
              autoFocus
              type="text"
              placeholder="搜尋程序名稱或 PID…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 bg-gray-900 text-white text-sm rounded px-3 py-2 outline-none border border-gray-600 focus:border-blue-500 transition-colors"
            />
            <button
              onClick={fetchProcesses}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              title="重新整理清單"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {/* Header row */}
          <div className="flex items-center justify-between px-4 py-1.5 text-xs text-gray-500 border-b border-gray-700/50">
            <span>程序名稱</span>
            <div className="flex gap-6">
              <span>CPU</span>
              <span>RAM</span>
            </div>
          </div>

          {/* Process list */}
          <div className="max-h-56 overflow-y-auto">
            {loading && (
              <p className="text-center text-gray-500 text-sm py-6">載入中…</p>
            )}
            {!loading && filtered.length === 0 && (
              <p className="text-center text-gray-500 text-sm py-6">找不到符合的程序</p>
            )}
            {!loading && filtered.map(proc => (
              <button
                key={proc.pid}
                onClick={() => handleSelect(proc.pid)}
                className={`w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-700 transition-colors text-sm ${selectedPid === proc.pid ? 'bg-gray-700/50' : ''}`}
              >
                <div className="flex flex-col items-start min-w-0">
                  <span className="text-white font-medium truncate max-w-48">{proc.name}</span>
                  <span className="text-gray-500 text-xs">PID: {proc.pid}</span>
                </div>
                <div className="flex gap-5 text-xs flex-shrink-0 ml-4">
                  <span className="text-blue-400 w-14 text-right">{proc.cpu_percent.toFixed(1)}%</span>
                  <span className="text-green-400 w-20 text-right">{proc.ram_mb.toFixed(0)} MB</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
