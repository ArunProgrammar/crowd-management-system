import { memo } from 'react'
import { NavLink } from 'react-router-dom'
import './DashboardSidebar.less'

const DashboardSidebar = memo(function DashboardSidebar({ isOpen, onNavigate }) {
  return (
    <aside className={`dashboard-sidebar${isOpen ? ' dashboard-sidebar--open' : ''}`}>
      <div className="dashboard-sidebar__brand">
        <span aria-hidden="true" className="dashboard-sidebar__brand-mark">
          N
        </span>
        <span>NEXORA</span>
      </div>

      <nav
        aria-label="Main navigation"
        className="dashboard-sidebar__nav"
        id="main-navigation"
      >
        <NavLink
          className={({ isActive }) =>
            `dashboard-sidebar__link${isActive ? ' dashboard-sidebar__link--active' : ''}`
          }
          onClick={onNavigate}
          to="/overview"
        >
          <span aria-hidden="true" className="dashboard-sidebar__icon">
            ⌂
          </span>
          <span>Overview</span>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `dashboard-sidebar__link${isActive ? ' dashboard-sidebar__link--active' : ''}`
          }
          onClick={onNavigate}
          to="/crowd-entries"
        >
          <span aria-hidden="true" className="dashboard-sidebar__icon">
            ↔
          </span>
          <span>Crowd Entries</span>
        </NavLink>
      </nav>

      <div className="dashboard-sidebar__footer">
        <span>SPACE, IN SYNC.</span>
      </div>
    </aside>
  )
})

export default DashboardSidebar
