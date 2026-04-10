import { AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react'
import type { Insight, InsightLevel } from '../types/metrics'

const LEVEL_STYLE: Record<InsightLevel, {
  icon: React.ElementType
  iconColor: string
  titleColor: string
  bg: string
  border: string
}> = {
  ok: {
    icon: CheckCircle,
    iconColor: 'text-green-400',
    titleColor: 'text-green-400',
    bg: 'bg-green-900/20',
    border: 'border-green-800/60',
  },
  warning: {
    icon: AlertTriangle,
    iconColor: 'text-yellow-400',
    titleColor: 'text-yellow-400',
    bg: 'bg-yellow-900/20',
    border: 'border-yellow-800/60',
  },
  critical: {
    icon: AlertCircle,
    iconColor: 'text-red-400',
    titleColor: 'text-red-400',
    bg: 'bg-red-900/20',
    border: 'border-red-800/60',
  },
}

interface InsightsPanelProps {
  insights: Insight[]
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
  return (
    <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
      <h2 className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-4">
        智慧診斷 / Insights
      </h2>
      <div className="flex flex-col gap-3">
        {insights.map((insight, i) => {
          const { icon: Icon, iconColor, titleColor, bg, border } = LEVEL_STYLE[insight.level]
          return (
            <div key={i} className={`flex gap-3 p-4 rounded-lg border ${bg} ${border}`}>
              <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColor}`} />
              <div className="flex flex-col gap-1">
                <p className={`text-sm font-semibold ${titleColor}`}>{insight.title}</p>
                <p className="text-gray-300 text-sm">{insight.description}</p>
                {insight.suggestion && (
                  <p className="text-gray-400 text-xs mt-0.5">{insight.suggestion}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
