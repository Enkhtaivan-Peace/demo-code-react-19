import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "@/features/home/HomePage";
import About from "@/features/about/AboutPage";
import Dashboard from "@/features/dashboard/DashboardPage";
import NotfoundPage from "@/features/notFound/NotfoundPage";
import UserPage from "./features/user/UserPage";
import ProductPage from "./features/product/ProductPage";

function Routers() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="users" element={<UserPage />} />
            <Route path="products" element={<ProductPage />} />
            <Route path="about" element={<About />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="*" element={<NotfoundPage />} />
        </Routes>
    );
}

export default Routers;
