import { memo, useMemo } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import DashboardPanel from './DashboardPanel.jsx'
import './DemographicsDonut.less'

const GROUP_COLORS = ['#7eb4b4', '#b6e1e2']

const DemographicsDonut = memo(function DemographicsDonut({ data }) {
  const chartData = useMemo(
    () =>
      data.breakdown.map((group) => ({
        ...group,
        value: group.count ?? group.percentage,
      })),
    [data.breakdown],
  )

  return (
    <DashboardPanel className="demographics-donut" title="Chart of Demographics">
      <div className="demographics-donut__chart">
        <ResponsiveContainer height="100%" width="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              endAngle={-270}
              innerRadius="65%"
              nameKey="group"
              outerRadius="88%"
              paddingAngle={3}
              stroke="none"
            >
              {chartData.map((group, index) => (
                <Cell fill={GROUP_COLORS[index % GROUP_COLORS.length]} key={group.group} />
              ))}
            </Pie>
            <Tooltip formatter={(value, name) => [`${value}%`, name]} />
          </PieChart>
        </ResponsiveContainer>
        <div className="demographics-donut__center">
          <span>Total Crowd</span>
          <strong>{data.totalCrowdPercentage}%</strong>
        </div>
      </div>

      <ul className="demographics-donut__breakdown">
        {chartData.map((group, index) => (
          <li key={group.group}>
            <span
              aria-hidden="true"
              className="demographics-donut__swatch"
              style={{ backgroundColor: GROUP_COLORS[index % GROUP_COLORS.length] }}
            />
            <span>
              <strong>{group.percentage}%</strong> {group.group}s
            </span>
          </li>
        ))}
      </ul>
    </DashboardPanel>
  )
})

export default DemographicsDonut
