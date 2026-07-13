// src/components/Sidebar.js

import React from "react";

import {
    Nav
}
from "react-bootstrap";

import {
    Link,
    useLocation
}
from "react-router-dom";

function Sidebar() {

    const location =
        useLocation();

    return (

        <div
            className="bg-dark text-white p-3"
            style={{
                minHeight: "calc(100vh - 150px)"
            }}
        >

            <h4 className="text-center">

                Admin Panel

            </h4>

            <Nav
                className="flex-column"
            >

                <Nav.Link
                    as={Link}
                    to="/admin/dashboard"
                    className={
                        location.pathname.includes(
                            "/dashboard"
                        )
                            ? "bg-primary text-white"
                            : "text-white"
                    }
                >
                    🏠 Dashboard
                </Nav.Link>

                <Nav.Link
                    as={Link}
                    to="/admin/district"
                    className={
                        location.pathname.includes(
                            "/district"
                        )
                            ? "bg-primary text-white"
                            : "text-white"
                    }
                >
                    📍 District Master
                </Nav.Link>

                <Nav.Link
                    as={Link}
                    to="/admin/place"
                     className={
        location.pathname.includes("/place")
            ? "bg-primary text-white"
            : "text-white"
    }
                >
                    🏘️ Place Master
                </Nav.Link>

                <Nav.Link
                    as={Link}
                    to="/admin/temple"
                    className="text-white"
                >
                    🛕 Temple Master
                </Nav.Link>
                <Nav.Link
                    as={Link}
                    to="/admin/temples"
                    className="text-white"
                >
                    🛕 Temple List
                </Nav.Link>
                <Nav.Link
                        as={Link}
                        to="/admin/gallery"
                       className={
        location.pathname.includes("/gallery")
            ? "bg-primary text-white"
            : "text-white"
    }
                    >
                    🖼️ Gallery Master
                    </Nav.Link>
                 <Nav.Link
                    as={Link}
                    to="/"
                    className="text-danger"
                >
                <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                </Nav.Link>
            </Nav>

        </div>
    );
}

export default Sidebar;