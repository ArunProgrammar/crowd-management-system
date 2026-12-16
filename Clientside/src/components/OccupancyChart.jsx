import { memo, useMemo } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import DashboardPanel from './DashboardPanel.jsx'
import './OccupancyChart.less'

const DISPLAY_END_MINUTES = 18 * 60

const OccupancyChart = memo(function OccupancyChart({ data }) {
  const chartData = useMemo(() => {
    const points = data.points.map((point) => ({ ...point }))
    const [liveHour, liveMinute] = data.liveAt.split(':').map(Number)
    const liveMinutes = liveHour * 60 + liveMinute

    for (let minutes = liveMinutes + 30; minutes <= DISPLAY_END_MINUTES; minutes += 30) {
      const hours = String(Math.floor(minutes / 60)).padStart(2, '0')
      const remainder = String(minutes % 60).padStart(2, '0')
      points.push({ time: `${hours}:${remainder}`, count: null })
    }

    return points
  }, [data.liveAt, data.points])

  return (
    <DashboardPanel
      className="occupancy-chart"
      legend={
        <span className="chart-legend">
          <span aria-hidden="true" className="chart-legend__dot chart-legend__dot--occupancy" />
          Occupancy
        </span>
      }
      title="Overall Occupancy"
    >
      <div aria-label="Overall occupancy trend by time" className="occupancy-chart__plot">
        <ResponsiveContainer height="100%" width="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 12, bottom: 8, left: 0 }}>
            <defs>
              <linearGradient id="occupancy-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#79b1b1" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#79b1b1" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e9edef" strokeDasharray="4 5" vertical />
            <XAxis
              axisLine={{ stroke: '#dce2e5' }}
              dataKey="time"
              tick={{ fill: '#778186', fontSize: 12 }}
              tickFormatter={(value) => (value.endsWith(':00') ? value : '')}
              tickLine={false}
              interval={0}
            />
            <YAxis
              axisLine={{ stroke: '#dce2e5' }}
              domain={[0, 250]}
              label={{ value: 'Count', angle: -90, position: 'insideLeft', fill: '#46545d' }}
              tick={{ fill: '#778186', fontSize: 12 }}
              tickLine={false}
              width={48}
            />
            <Tooltip
              formatter={(value) => [`${value} people`, 'Occupancy']}
              labelFormatter={(label) => `Time: ${label}`}
            />
            <ReferenceLine
              label={{ value: 'LIVE', position: 'top', fill: '#bd2c24', fontSize: 11, fontWeight: 700 }}
              stroke="#bd2c24"
              strokeDasharray="5 4"
              x={data.liveAt}
            />
            <Area
              activeDot={{ r: 4, fill: '#168f8d', stroke: '#fff', strokeWidth: 2 }}
              dataKey="count"
              dot={false}
              fill="url(#occupancy-fill)"
              name="Occupancy"
              stroke="#79b1b1"
              strokeWidth={2.25}
              type="monotone"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="occupancy-chart__axis-label">Time</div>
    </DashboardPanel>
  )
})

export default OccupancyChart
