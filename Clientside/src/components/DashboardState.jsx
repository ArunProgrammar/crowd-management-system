import './DashboardState.less'

function DashboardState({ title, message, actionLabel, onAction, isError = false }) {
  return (
    <section
      aria-live={isError ? 'assertive' : 'polite'}
      className={`dashboard-state${isError ? ' dashboard-state--error' : ''}`}
      role={isError ? 'alert' : 'status'}
    >
      {!isError && <span aria-hidden="true" className="dashboard-state__spinner" />}
      <h2>{title}</h2>
      <p>{message}</p>
      {actionLabel && (
        <button className="dashboard-state__action" onClick={onAction} type="button">
          {actionLabel}
        </button>
      )}
    </section>
  )
}

export default DashboardState
