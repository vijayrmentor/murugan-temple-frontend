// src/layouts/UserLayout.js

import React from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function UserLayout() {

    return (

        <div className="d-flex flex-column min-vh-100">

            {/* Header */}
            <Header />

            {/* Navigation */}
            <Navbar />

            {/* Website Content */}
            <main
                className="container py-4 flex-grow-1"
            >
                <Outlet />
            </main>

            {/* Footer */}
            <Footer />

        </div>
    );
}

export default UserLayout;