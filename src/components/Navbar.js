// src/components/Navbar.js

import React from "react";

import {
    Navbar,
    Nav,
    Container
} from "react-bootstrap";

import {
    Link
} from "react-router-dom";

function CustomNavbar() {

    return (

        <Navbar
            expand="lg"
            bg="light"
            className="shadow-sm"
        >

            <Container>

                <Navbar.Brand
                    as={Link}
                    to="/"
                >
                    🛕 Murugan Temple
                </Navbar.Brand>

                <Navbar.Toggle />

                <Navbar.Collapse>

                    <Nav className="me-auto">

                        <Nav.Link
                            as={Link}
                            to="/"
                        >
                            Home
                        </Nav.Link>

                        <Nav.Link
                            as={Link}
                            to="/about"
                        >
                            About
                        </Nav.Link>

                        <Nav.Link
                            as={Link}
                            to="/Temples"
                        >
                            Contact
                        </Nav.Link>

                    </Nav>

                    <Nav>

                        <Nav.Link
                            as={Link}
                            to="/admin/login"
                        >
                            Admin Login
                        </Nav.Link>

                    </Nav>

                    
                </Navbar.Collapse>

            </Container>

        </Navbar>
    );
}

export default CustomNavbar;