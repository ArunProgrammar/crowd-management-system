import { Navigate, Route, Routes } from 'react-router-dom'
import CrowdEntriesPage from './pages/CrowdEntriesPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import OverviewPage from './pages/OverviewPage.jsx'
import DashboardLayout from './components/DashboardLayout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { getAccessToken } from './services/apiClient.js'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={getAccessToken() ? '/overview' : '/login'} replace />}
      />
      <Route
        path="/login"
        element={getAccessToken() ? <Navigate to="/overview" replace /> : <LoginPage />}
      />
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/crowd-entries" element={<CrowdEntriesPage />} />
        </Route>
      </Route>
      <Route
        path="*"
        element={<Navigate to={getAccessToken() ? '/overview' : '/login'} replace />}
      />
    </Routes>
  )
}

export default App
