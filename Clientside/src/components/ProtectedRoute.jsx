import { Navigate, Outlet } from 'react-router-dom'
import { getAccessToken } from '../services/apiClient.js'

function ProtectedRoute() {
  return getAccessToken() ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute
