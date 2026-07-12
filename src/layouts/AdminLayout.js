// src/layouts/AdminLayout.js

import React from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function AdminLayout() {

    return (

        <div className="admin-wrapper">

            {/* Header */}
            <Header />

            {/* Navbar */}
            <Navbar />

            {/* Main Body */}
            <div className="container-fluid">

                <div className="row">

                    {/* Sidebar */}
                    <div
                        className="col-lg-2 col-md-3 p-0"
                    >
                        <Sidebar />
                    </div>

                    {/* Content Area */}
                    <div
                        className="col-lg-10 col-md-9 p-4 bg-light"
                        style={{
                            minHeight: "calc(100vh - 150px)"
                        }}
                    >

                        <Outlet />

                    </div>

                </div>

            </div>

            {/* Footer */}
            <Footer />

        </div>
    );
}

export default AdminLayout;