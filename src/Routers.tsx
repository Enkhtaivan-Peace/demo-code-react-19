import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import NotificationPage from "./features/notifications/NotificationPage";
import LoginPage from "./features/auth/LoginPage";
import ProtectedRoute from "./features/auth/ProtectedRoute";

// Lazy imports
const Home = lazy(() => import("@/features/home/HomePage"));
const About = lazy(() => import("@/features/about/AboutPage"));
const Dashboard = lazy(() => import("@/features/dashboard/DashboardPage"));
const NotfoundPage = lazy(() => import("@/features/notFound/NotfoundPage"));
const UserPage = lazy(() => import("@/features/user/UserPage"));
const ProductPage = lazy(() => import("@/features/product/ProductPage"));
const OverviewPage = lazy(() => import("@/features/overview/OverviewPage"));

function Routers() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="users" index element={<UserPage />} />
                    <Route
                        path="notifications"
                        element={<NotificationPage />}
                    />
                    <Route path="products" element={<ProductPage />} />
                    <Route path="about" element={<About />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="overview" element={<OverviewPage />} />
                    <Route path="*" element={<NotfoundPage />} />
                </Route>
                <Route path="*" element={<NotfoundPage />} />
            </Routes>
        </Suspense>
    );
}

export default Routers;
