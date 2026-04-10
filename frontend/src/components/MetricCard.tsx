interface MetricCardProps {
  label: string
  value: number
  unit?: string
  sublabel?: string
  color: string
}

export function MetricCard({ label, value, unit = '%', sublabel, color }: MetricCardProps) {
  return (
    <div className="bg-gray-800 rounded-xl p-5 flex flex-col gap-3 border border-gray-700">
      <span className="text-gray-400 text-xs font-semibold uppercase tracking-widest">
        {label}
      </span>
      <div className="flex items-end gap-1">
        <span className="text-5xl font-bold text-white tabular-nums">
          {value.toFixed(1)}
        </span>
        <span className="text-gray-400 text-lg mb-1">{unit}</span>
      </div>
      {sublabel && (
        <span className="text-gray-500 text-xs">{sublabel}</span>
      )}
      <div className="w-full bg-gray-700 rounded-full h-1.5">
        <div
          className="h-1.5 rounded-full transition-all duration-700"
          style={{ width: `${Math.min(value, 100)}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}
