import { useEffect, useRef, useState } from 'react'
import './DashboardHeader.less'

function DashboardHeader({
  isMenuExpanded,
  onMenuToggle,
  onSignOut,
}) {
  const [openMenu, setOpenMenu] = useState(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setOpenMenu(null)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [])

  const toggleMenu = (menu) => {
    setOpenMenu((currentMenu) => (currentMenu === menu ? null : menu))
  }

  return (
    <header className="dashboard-header">
      <div className="dashboard-header__identity">
        <button
          aria-label="Toggle navigation menu"
          aria-controls="main-navigation"
          aria-expanded={isMenuExpanded}
          className="dashboard-header__menu-button"
          onClick={onMenuToggle}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        <span className="dashboard-header__product">Crowd Solutions</span>
        <span aria-hidden="true" className="dashboard-header__divider" />
        <button className="dashboard-header__location" type="button">
          <span aria-hidden="true" className="dashboard-header__location-pin" />
          Avenue Mall
        </button>
      </div>

      <div className="dashboard-header__actions" ref={menuRef}>
        <span aria-label="Language: English" className="dashboard-header__language">
          EN
        </span>
        <div className="dashboard-header__menu-wrap">
          <button
            aria-expanded={openMenu === 'notifications'}
            aria-label="Notifications"
            className="dashboard-header__icon-button"
            onClick={() => toggleMenu('notifications')}
            type="button"
          >
            <span aria-hidden="true" className="dashboard-header__bell" />
            <span className="dashboard-header__notification-dot" />
          </button>
          {openMenu === 'notifications' && (
            <div className="dashboard-header__popover">
              <strong>Notifications</strong>
              <p>You’re all caught up.</p>
            </div>
          )}
        </div>
        <div className="dashboard-header__menu-wrap">
          <button
            aria-expanded={openMenu === 'profile'}
            aria-label="Open account menu"
            className="dashboard-header__avatar"
            onClick={() => toggleMenu('profile')}
            type="button"
          >
            A
          </button>
          {openMenu === 'profile' && (
            <div className="dashboard-header__popover dashboard-header__popover--profile">
              <strong>Nexora account</strong>
              <button onClick={onSignOut} type="button">Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default DashboardHeader
