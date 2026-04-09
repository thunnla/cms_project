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
            {
                path: '/about',
                element: <div>About</div>
            },
            {
                path: '/blog',
                element: <div>Blog</div>
            },
            {
                path: '/blog/:id',
                element: <div>Blog Detail</div>
            },
            {
                path: '/contact',
                element: <div>Contact</div>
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
            },
            {
                path: '/admin/blogs',
                element: <div>Blogs</div>
            },
            {
                path: '/admin/posts',
                element: <div>Posts</div>
            },
            {
                path: '/admin/users',
                element: <div>Users</div>
            }
        ]
    }
]);

export default routes;