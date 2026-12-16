import { lazy, Suspense } from 'react'
import DashboardState from '../components/DashboardState.jsx'
import OccupancySummary from '../components/OccupancySummary.jsx'
import useOverviewDashboard from '../hooks/useOverviewDashboard.js'
import './OverviewPage.less'

const OccupancyChart = lazy(() => import('../components/OccupancyChart.jsx'))
const DemographicsDonut = lazy(
  () => import('../components/DemographicsDonut.jsx'),
)
const DemographicsTrendChart = lazy(
  () => import('../components/DemographicsTrendChart.jsx'),
)

function OverviewPage() {
  const { data, error, isError, isLoading, refetch } = useOverviewDashboard()

  if (isLoading) {
    return (
      <div className="overview-page">
        <DashboardState
          message="Loading the latest occupancy and demographic data."
          title="Loading overview"
        />
      </div>
    )
  }

  if (isError) {
    const message = error.response?.data?.message ?? error.message

    return (
      <div className="overview-page">
        <DashboardState
          actionLabel="Try again"
          isError
          message={`${message} Check that the backend is running and your session is valid.`}
          onAction={() => refetch()}
          title="Overview data unavailable"
        />
      </div>
    )
  }

  return (
    <div className="overview-page">
      <div className="overview-page__heading">
        <div>
          <h1>Overview</h1>
          <p>Monitor occupancy and understand today’s visitors.</p>
        </div>
        <div className="overview-page__date">
          <span aria-hidden="true" className="overview-page__calendar-icon" />
          Today
        </div>
      </div>

      <section aria-labelledby="occupancy-heading" className="overview-page__section">
        <h2 id="occupancy-heading">Occupancy</h2>
        <OccupancySummary metrics={data.occupancy.metrics} />
        <Suspense
          fallback={
            <DashboardState
              message="Preparing the occupancy visualization."
              title="Loading chart"
            />
          }
        >
          <OccupancyChart data={data.occupancy.overallOccupancy} />
        </Suspense>
      </section>

      <section aria-labelledby="demographics-heading" className="overview-page__section">
        <h2 id="demographics-heading">Demographics</h2>
        <Suspense
          fallback={
            <DashboardState
              message="Preparing the demographics visualizations."
              title="Loading charts"
            />
          }
        >
          <div className="overview-page__demographics">
            <DemographicsDonut data={data.demographics} />
            <DemographicsTrendChart data={data.demographics.analysis} />
          </div>
        </Suspense>
      </section>
    </div>
  )
}

export default OverviewPage
