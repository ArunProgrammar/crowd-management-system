import { memo } from 'react'
import './MetricCard.less'

const MetricCard = memo(function MetricCard({ metric }) {
  const direction = metric.change.direction

  return (
    <article className="metric-card">
      <h3>{metric.label}</h3>
      <p className="metric-card__value">{metric.value}</p>
      <div className={`metric-card__change metric-card__change--${direction}`}>
        <span aria-hidden="true" className="metric-card__trend">
          {direction === 'up' ? '↗' : '↘'}
        </span>
        <span>
          {metric.change.percentage}% {metric.change.comparison}
        </span>
      </div>
    </article>
  )
})

export default MetricCard
