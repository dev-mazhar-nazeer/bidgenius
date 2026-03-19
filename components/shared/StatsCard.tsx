import { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string
  change: string
  up: boolean
  color: 'blue' | 'teal' | 'green' | 'amber'
  icon: ReactNode
}

export default function StatCard({
  label, value, change, up, color, icon
}: StatCardProps) {
  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-card-header">
        <div className={`stat-icon stat-icon-${color}`}>
          {icon}
        </div>
        <span className={`badge ${up ? 'badge-up' : 'badge-down'}`}>
          {change}
        </span>
      </div>
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  )
}