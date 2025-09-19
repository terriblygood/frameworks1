import { Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'

function ProtectedRoute() {
  const token = useAppSelector(s => s.auth.token)
  if (!token) return <Navigate to="/auth/login" replace />
  return <Outlet />
}

export default ProtectedRoute


