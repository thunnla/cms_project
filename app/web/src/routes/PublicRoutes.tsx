import { Navigate, Outlet } from 'react-router-dom'
import authStore from '../features/auth/stores/authStore';
import PublicHeader from '../shared/components/themes/public/PublicHeader';
import PublicFooter from '../shared/components/themes/public/PublicFooter';

function PublicRoutes() {
  const { isAuthenticated, accessToken } = authStore() as { isAuthenticated: boolean; accessToken: string };
  if (isAuthenticated && accessToken) {
    return <Navigate to="/admin" />
  }
  return (
    <>
      <PublicHeader />
      <Outlet />
      <PublicFooter />
    </>
  )
}

export default PublicRoutes