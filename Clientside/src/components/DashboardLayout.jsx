import { useEffect, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import DashboardHeader from './DashboardHeader.jsx'
import DashboardSidebar from './DashboardSidebar.jsx'
import { clearAccessToken } from '../services/apiClient.js'
import './DashboardLayout.less'

function DashboardLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    window.matchMedia('(max-width: 900px)').matches,
  )
  const mainRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  useEffect(() => {
    mainRef.current?.focus({ preventScroll: true })
  }, [location.pathname])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 900px)')
    const handleViewportChange = (event) => {
      setIsMobileViewport(event.matches)
      if (!event.matches) setIsMobileSidebarOpen(false)
    }

    mediaQuery.addEventListener('change', handleViewportChange)
    return () => mediaQuery.removeEventListener('change', handleViewportChange)
  }, [])

  const handleSignOut = () => {
    clearAccessToken()
    queryClient.clear()
    navigate('/login', { replace: true })
  }

  const handleMenuToggle = () => {
    if (isMobileViewport) {
      setIsMobileSidebarOpen((open) => !open)
      return
    }

    setIsSidebarCollapsed((collapsed) => !collapsed)
  }

  const closeSidebar = () => setIsMobileSidebarOpen(false)

  return (
    <div
      className={`dashboard-layout${isSidebarCollapsed ? ' dashboard-layout--sidebar-collapsed' : ''}`}
    >
      {isMobileSidebarOpen && (
        <button
          aria-label="Close navigation menu"
          className="dashboard-layout__scrim"
          onClick={closeSidebar}
          type="button"
        />
      )}
      <DashboardSidebar isOpen={isMobileSidebarOpen} onNavigate={closeSidebar} />
      <div className="dashboard-layout__content">
        <DashboardHeader
          isMenuExpanded={
            isMobileViewport ? isMobileSidebarOpen : !isSidebarCollapsed
          }
          onMenuToggle={handleMenuToggle}
          onSignOut={handleSignOut}
        />
        <main
          className="dashboard-layout__main"
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
