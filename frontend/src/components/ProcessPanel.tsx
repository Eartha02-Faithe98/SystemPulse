import type { ProcessInfo } from '../types/metrics'

interface ProcessPanelProps {
  process: ProcessInfo
}

export function ProcessPanel({ process }: ProcessPanelProps) {
  const isRunning = process.status === 'running'

  return (
    <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-white font-semibold text-base">{process.name}</h3>
          <span className="text-gray-500 text-xs">PID: {process.pid}</span>
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${isRunning ? 'bg-green-900/50 text-green-400' : 'bg-yellow-900/50 text-yellow-400'}`}>
          {process.status}
        </span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-5">
        {/* CPU */}
        <div className="flex flex-col gap-2">
          <span className="text-gray-400 text-xs font-semibold uppercase tracking-widest">CPU</span>
          <span className="text-3xl font-bold text-blue-400 tabular-nums">
            {process.cpu_percent.toFixed(1)}<span className="text-lg font-normal text-gray-400">%</span>
          </span>
          <div className="w-full bg-gray-700 rounded-full h-1.5">
            <div
              className="h-1.5 rounded-full bg-blue-500 transition-all duration-700"
              style={{ width: `${Math.min(process.cpu_percent, 100)}%` }}
            />
          </div>
        </div>

        {/* RAM */}
        <div className="flex flex-col gap-2">
          <span className="text-gray-400 text-xs font-semibold uppercase tracking-widest">Memory</span>
          <span className="text-3xl font-bold text-green-400 tabular-nums">
            {process.ram_mb.toFixed(0)}<span className="text-lg font-normal text-gray-400"> MB</span>
          </span>
          <div className="w-full bg-gray-700 rounded-full h-1.5">
            <div
              className="h-1.5 rounded-full bg-green-500 transition-all duration-700"
              style={{ width: `${Math.min(process.ram_percent, 100)}%` }}
            />
          </div>
          <span className="text-gray-500 text-xs">{process.ram_percent.toFixed(2)}% of system RAM</span>
        </div>
      </div>
    </div>
  )
}
