export interface SystemMetrics {
  timestamp: number
  cpu: {
    total: number
    cores: number[]
  }
  ram: {
    percent: number
    used_gb: number
    total_gb: number
  }
  gpu: {
    percent: number
    vram_percent: number
    temp_c: number
  } | null
  process: ProcessInfo | null
  insights: Insight[]
}

export interface ProcessInfo {
  pid: number
  name: string
  cpu_percent: number
  ram_mb: number
  ram_percent: number
  status: string
}

export interface ProcessListItem {
  pid: number
  name: string
  cpu_percent: number
  ram_mb: number
  status: string
}

export type InsightLevel = 'ok' | 'warning' | 'critical'

export interface Insight {
  level: InsightLevel
  title: string
  description: string
  suggestion: string
}
