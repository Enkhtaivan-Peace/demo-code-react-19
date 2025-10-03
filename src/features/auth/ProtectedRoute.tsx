import { useGeneral } from "@/common/GeneralProvider";
import { ResponsiveLayout } from "@/ui/layout/ResponsiveLayout";
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({
    children,
}: {
    children?: React.ReactNode;
}) {
    // const { isAuthenticated } = useGeneral();
    const isAuthenticated = true;
    if (!isAuthenticated) {
        return <Navigate to="/" replace />; // Redirect if not authenticated
    }

    // const renderUI = children ?? <Outlet />;
    return <ResponsiveLayout />;
}
