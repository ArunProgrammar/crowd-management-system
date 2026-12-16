import { memo } from 'react'
import MetricCard from './MetricCard.jsx'
import './OccupancySummary.less'

const OccupancySummary = memo(function OccupancySummary({ metrics }) {
  const groupedMetrics = metrics.slice(0, 2)
  const finalMetric = metrics[2]

  return (
    <div className="occupancy-summary">
      <div className="occupancy-summary__paired">
        {groupedMetrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
      {finalMetric && (
        <div className="occupancy-summary__single">
          <MetricCard metric={finalMetric} />
        </div>
      )}
    </div>
  )
})

export default OccupancySummary
