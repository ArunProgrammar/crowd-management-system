import { memo } from 'react'
import './DashboardPanel.less'

const DashboardPanel = memo(function DashboardPanel({
  title,
  legend,
  children,
  className = '',
}) {
  return (
    <section className={`dashboard-panel ${className}`.trim()}>
      <header className="dashboard-panel__header">
        <h2>{title}</h2>
        {legend && <div className="dashboard-panel__legend">{legend}</div>}
      </header>
      {children}
    </section>
  )
})

export default DashboardPanel
