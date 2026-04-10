import { useState, useCallback } from 'react'
import { Activity, Wifi, WifiOff } from 'lucide-react'
import { useSystemMetrics } from './hooks/useSystemMetrics'
import { MetricCard } from './components/MetricCard'
import { RealtimeChart } from './components/RealtimeChart'
import { ProcessSelector } from './components/ProcessSelector'
import { ProcessPanel } from './components/ProcessPanel'
import { InsightsPanel } from './components/InsightsPanel'

function App() {
  const [selectedPid, setSelectedPid] = useState<number | null>(null)
  const { latest, history, connected, watchProcess } = useSystemMetrics()

  const handleSelectProcess = useCallback((pid: number | null) => {
    setSelectedPid(pid)
    watchProcess(pid)
  }, [watchProcess])

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-blue-500" />
          <h1 className="text-xl font-bold tracking-tight">SystemPulse</h1>
        </div>
        <div className={`flex items-center gap-2 text-sm font-medium ${connected ? 'text-green-400' : 'text-red-400'}`}>
          {connected
            ? <><Wifi className="w-4 h-4" /> Live</>
            : <><WifiOff className="w-4 h-4" /> Disconnected</>
          }
        </div>
      </header>

      {/* System Metric Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <MetricCard
          label="CPU Usage"
          value={latest?.cpu.total ?? 0}
          color="#3b82f6"
          sublabel={latest ? `${latest.cpu.cores.length} cores` : '—'}
        />
        <MetricCard
          label="RAM Usage"
          value={latest?.ram.percent ?? 0}
          color="#10b981"
          sublabel={
            latest
              ? `${latest.ram.used_gb.toFixed(1)} / ${latest.ram.total_gb.toFixed(1)} GB`
              : '—'
          }
        />
      </div>

      {/* Real-time Chart */}
      <div className="mb-6">
        <RealtimeChart history={history} />
      </div>

      {/* Process Monitor Section */}
      <div className="mb-4">
        <h2 className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-3">
          程序監測
        </h2>
        <ProcessSelector selectedPid={selectedPid} onSelect={handleSelectProcess} />
      </div>

      {latest?.process && (
        <div className="mb-4">
          <ProcessPanel process={latest.process} />
        </div>
      )}

      {/* Insights — always show when connected */}
      {latest?.insights && latest.insights.length > 0 && (
        <InsightsPanel insights={latest.insights} />
      )}
    </div>
  )
}

export default App
