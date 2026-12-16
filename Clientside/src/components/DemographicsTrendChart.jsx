import { memo, useMemo } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import DashboardPanel from './DashboardPanel.jsx'
import './DemographicsTrendChart.less'

const DemographicsTrendChart = memo(function DemographicsTrendChart({ data }) {
  const maxCount = useMemo(() => {
    const maximum = Math.max(...data.series.flatMap((point) => [point.male, point.female]))
    return Math.ceil(maximum / 50) * 50 + 50
  }, [data.series])

  const legend = (
    <div className="demographics-trend__legend">
      <span><i className="demographics-trend__legend-dot demographics-trend__legend-dot--male" />Male</span>
      <span><i className="demographics-trend__legend-dot demographics-trend__legend-dot--female" />Female</span>
    </div>
  )

  return (
    <DashboardPanel
      className="demographics-trend"
      legend={legend}
      title="Demographics Analysis"
    >
      <div aria-label="Male and female count by time" className="demographics-trend__plot">
        <ResponsiveContainer height="100%" width="100%">
          <AreaChart data={data.series} margin={{ top: 10, right: 12, bottom: 8, left: 0 }}>
            <defs>
              <linearGradient id="male-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#7eb4b4" stopOpacity={0.16} />
                <stop offset="100%" stopColor="#7eb4b4" stopOpacity={0.015} />
              </linearGradient>
              <linearGradient id="female-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#b6e1e2" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#b6e1e2" stopOpacity={0.015} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e9edef" strokeDasharray="4 5" vertical />
            <XAxis
              axisLine={{ stroke: '#dce2e5' }}
              dataKey="time"
              interval={1}
              tick={{ fill: '#778186', fontSize: 12 }}
              tickFormatter={(value) => (value.endsWith(':00') ? value : '')}
              tickLine={false}
            />
            <YAxis
              axisLine={{ stroke: '#dce2e5' }}
              domain={[0, maxCount]}
              label={{ value: 'Count', angle: -90, position: 'insideLeft', fill: '#46545d' }}
              tick={{ fill: '#778186', fontSize: 12 }}
              tickLine={false}
              width={48}
            />
            <Tooltip
              formatter={(value, name) => [`${value} people`, name === 'male' ? 'Male' : 'Female']}
              labelFormatter={(label) => `Time: ${label}`}
            />
            <Area
              dataKey="male"
              dot={false}
              fill="url(#male-fill)"
              name="male"
              stroke="#7eb4b4"
              strokeWidth={2.25}
              type="monotone"
            />
            <Area
              dataKey="female"
              dot={false}
              fill="url(#female-fill)"
              name="female"
              stroke="#9bd7d8"
              strokeWidth={2.25}
              type="monotone"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="demographics-trend__axis-label">Time</div>
    </DashboardPanel>
  )
})

export default DemographicsTrendChart
