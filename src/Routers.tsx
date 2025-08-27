import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./features/home/Home";
import About from "./features/about/About";
import Dashboard from "./features/dashboard/Dashboard";

function Routers() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="dashboard" element={<Dashboard />} />
        </Routes>
    );
}

export default Routers;
