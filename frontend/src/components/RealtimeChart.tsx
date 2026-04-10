import ReactECharts from 'echarts-for-react'
import type { SystemMetrics } from '../types/metrics'

interface RealtimeChartProps {
  history: SystemMetrics[]
}

export function RealtimeChart({ history }: RealtimeChartProps) {
  const timestamps = history.map(d =>
    new Date(d.timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
  )
  const cpuData = history.map(d => d.cpu.total)
  const ramData = history.map(d => d.ram.percent)

  const option = {
    backgroundColor: 'transparent',
    animation: false,
    grid: { top: 40, bottom: 40, left: 55, right: 20 },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#1f2937',
      borderColor: '#374151',
      textStyle: { color: '#f9fafb', fontSize: 12 },
      formatter: (params: { seriesName: string; value: number }[]) =>
        params.map(p => `${p.seriesName}: ${p.value.toFixed(1)}%`).join('<br/>'),
    },
    legend: {
      data: ['CPU', 'RAM'],
      textStyle: { color: '#9ca3af', fontSize: 12 },
      right: 10,
      top: 8,
    },
    xAxis: {
      type: 'category',
      data: timestamps,
      axisLine: { lineStyle: { color: '#374151' } },
      axisTick: { lineStyle: { color: '#374151' } },
      axisLabel: { color: '#6b7280', fontSize: 11, interval: 9 },
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#6b7280', fontSize: 11, formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#1f2937', type: 'dashed' } },
    },
    series: [
      {
        name: 'CPU',
        type: 'line',
        smooth: true,
        symbol: 'none',
        data: cpuData,
        lineStyle: { color: '#3b82f6', width: 2 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(59,130,246,0.25)' },
              { offset: 1, color: 'rgba(59,130,246,0)' },
            ],
          },
        },
      },
      {
        name: 'RAM',
        type: 'line',
        smooth: true,
        symbol: 'none',
        data: ramData,
        lineStyle: { color: '#10b981', width: 2 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(16,185,129,0.25)' },
              { offset: 1, color: 'rgba(16,185,129,0)' },
            ],
          },
        },
      },
    ],
  }

  return (
    <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
      <h2 className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-2">
        Real-time Usage — Last 60s
      </h2>
      <ReactECharts option={option} style={{ height: '280px' }} notMerge />
    </div>
  )
}
