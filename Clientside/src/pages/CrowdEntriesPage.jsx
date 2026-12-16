import { useState } from 'react'
import DashboardState from '../components/DashboardState.jsx'
import useCrowdEntries from '../hooks/useCrowdEntries.js'
import './CrowdEntriesPage.less'

const PAGE_SIZE_OPTIONS = [10, 20, 30, 40]

function getInitials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
}

function CrowdEntriesPage() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0])
  const { data, error, isError, isFetching, isPending, refetch } =
    useCrowdEntries(page, pageSize)

  if (isPending) {
    return (
      <div className="crowd-entries-page">
        <DashboardState
          message="Loading today's entry and dwell-time records."
          title="Loading crowd entries"
        />
      </div>
    )
  }

  if (isError) {
    const message = error.response?.data?.message ?? error.message

    return (
      <div className="crowd-entries-page">
        <DashboardState
          actionLabel="Try again"
          isError
          message={`${message} Check that the backend is running and your session is valid.`}
          onAction={() => refetch()}
          title="Crowd entries unavailable"
        />
      </div>
    )
  }

  const { records, pagination } = data
  const startRecord =
    pagination.totalRecords === 0
      ? 0
      : (pagination.page - 1) * pagination.pageSize + 1
  const endRecord = Math.min(
    pagination.page * pagination.pageSize,
    pagination.totalRecords,
  )

  return (
    <div className="crowd-entries-page">
      <div className="crowd-entries-page__heading">
        <h1>Crowd Entries</h1>
        <div aria-label="Date filter: Today" className="crowd-entries-page__date">
          <span
            aria-hidden="true"
            className="crowd-entries-page__calendar-icon"
          />
          Today
        </div>
      </div>

      <div className="crowd-entries-page__table-card">
        <div
          aria-label="Crowd entry records"
          className="crowd-entries-page__table-scroll"
          role="region"
          tabIndex={0}
        >
          <table className="crowd-entries-page__table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Sex</th>
                <th scope="col">Entry</th>
                <th scope="col">Exit</th>
                <th scope="col">Dwell Time</th>
              </tr>
            </thead>
            <tbody>
              {records.length > 0 ? (
                records.map((record, index) => (
                  <tr key={record.id}>
                    <td>
                      <span className="crowd-entries-page__person">
                        <span
                          aria-hidden="true"
                          className={`crowd-entries-page__avatar crowd-entries-page__avatar--${index % 6}`}
                        >
                          {getInitials(record.name)}
                        </span>
                        <span>{record.name}</span>
                      </span>
                    </td>
                    <td>{record.sex}</td>
                    <td>{record.entryTime}</td>
                    <td>{record.exitTime ?? '--'}</td>
                    <td>{record.dwellTime ?? '--'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="crowd-entries-page__empty" colSpan={5}>
                    No entry records are available for today.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <footer className="crowd-entries-page__footer">
        <p className="crowd-entries-page__total">
          Total Records <strong>({pagination.totalRecords})</strong>
        </p>
        <div className="crowd-entries-page__pagination">
          <div className="crowd-entries-page__page-size-wrap">
            <select
              aria-label="Records per page"
              className="crowd-entries-page__page-size"
              disabled={isFetching}
              onChange={(event) => {
                setPage(1)
                setPageSize(Number(event.target.value))
              }}
              value={pageSize}
            >
              {PAGE_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option} records per page
                </option>
              ))}
            </select>
          </div>
          <span aria-live="polite" className="crowd-entries-page__range">
            {startRecord} - {endRecord}
          </span>
          <button
            aria-label="Previous page"
            className="crowd-entries-page__page-arrow"
            disabled={page === 1 || isFetching}
            onClick={() => setPage((currentPage) => currentPage - 1)}
            type="button"
          >
            ‹
          </button>
          <button
            aria-label="Next page"
            className="crowd-entries-page__page-arrow"
            disabled={page >= pagination.totalPages || isFetching}
            onClick={() => setPage((currentPage) => currentPage + 1)}
            type="button"
          >
            ›
          </button>
        </div>
      </footer>
    </div>
  )
}

export default CrowdEntriesPage
