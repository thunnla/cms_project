import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";

const LoginPage = lazy(() => import("../pages/public/LoginPage"));
const DashboardPage = lazy(() => import("../pages/private/DashboardPage"));
const NotFound = lazy(() => import("../shared/pages/NotFound"));
const PublicRoutes = lazy(() => import("./PublicRoutes"));
const PrivateRoutes = lazy(() => import("./PrivateRoutes"));
const App = lazy(() => import("../App"));
const routes = createBrowserRouter([
    {
        path: '/',
        element: <Suspense fallback={<div>Loading...</div>}><PublicRoutes /></Suspense>,
        children: [
            {
                path: '',
                element: <App />
            },
            {
                path: '/login',
                element: <LoginPage />
            },

            // Special route
            {
                path: '*',
                element: <NotFound />
            }
        ]
    },
    {
        path: '/admin',
        element: <Suspense fallback={<div>Loading...</div>}><PrivateRoutes /></Suspense>,
        children: [
            {
                path: '',
                element: <DashboardPage />
            }
        ]
    }
]);

export default routes;