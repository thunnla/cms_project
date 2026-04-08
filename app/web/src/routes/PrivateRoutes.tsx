import { Navigate, Outlet } from "react-router-dom";
import authStore from "../features/auth/stores/authStore";
import Header from "../shared/components/themes/private/Header";
import Sidebar from "../shared/components/themes/private/Sidebar";
import Footer from "../shared/components/themes/private/Footer";


function PrivateRoutes() {
  const { isAuthenticated, accessToken } = authStore() as { isAuthenticated: boolean; accessToken: string };
  if(!isAuthenticated || !accessToken){
    return <Navigate to="/login" />
  }
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:px-8">
        <Sidebar />
        <main className="min-w-0 flex-1">
          <div className="min-h-[calc(100vh-14rem)] rounded-3xl border border-slate-200 bg-white/85 p-4 shadow-2xl shadow-slate-200/40 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-white/5 dark:shadow-slate-950/25 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  ) 
}

export default PrivateRoutes