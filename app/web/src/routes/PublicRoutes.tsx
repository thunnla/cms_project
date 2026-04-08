import { Navigate, Outlet } from 'react-router-dom'
import authStore from '../features/auth/stores/authStore';

function PublicRoutes() {
  const { isAuthenticated, accessToken } = authStore() as { isAuthenticated: boolean; accessToken: string };
  if (isAuthenticated && accessToken) {
    return <Navigate to="/admin" />
  }
  return <Outlet />
}

export default PublicRoutes