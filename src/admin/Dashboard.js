// src/admin/Dashboard.js

import React from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { logout } from "../services/authService";

function Dashboard() {

    const navigate = useNavigate();

    const handleLogout = async () => {

        try {

            const response = await logout();

            if (response.data.success) {

                alert(response.data.message);

                navigate("/admin/login");
            }

        } catch (error) {

            console.log(error);
        }
    };

    return (
        <Container fluid className="mt-4">

            <Row className="mb-3">

                <Col>
                    <h2>
                        Temple Website - Admin Dashboard
                    </h2>
                </Col>

                <Col className="text-end">

                    <Button
                        variant="danger"
                        onClick={handleLogout}
                    >
                        Logout
                    </Button>

                </Col>

            </Row>

            <Row>

                <Col md={4} className="mb-3">

                    <Card>
                        <Card.Body>

                            <h4>
                                District Master
                            </h4>

                            <p>
                                Manage District Information
                            </p>

                            <Button
                                variant="primary"
                                onClick={() =>
                                    navigate(
                                        "/admin/district"
                                    )
                                }
                            >
                                Open
                            </Button>

                        </Card.Body>
                    </Card>

                </Col>

                <Col md={4} className="mb-3">

                    <Card>
                        <Card.Body>

                            <h4>
                                Place Master
                            </h4>

                            <p>
                                Manage Place Information
                            </p>

                            <Button
                                variant="success"
                                onClick={() =>
                                    navigate(
                                        "/admin/place"
                                    )
                                }
                            >
                                Open
                            </Button>

                        </Card.Body>
                    </Card>

                </Col>

                <Col md={4} className="mb-3">

                    <Card>
                        <Card.Body>

                            <h4>
                                Temple Master
                            </h4>

                            <p>
                                Manage Temple Information
                            </p>

                            <Button
                                variant="warning"
                                onClick={() =>
                                    navigate(
                                        "/admin/temple"
                                    )
                                }
                            >
                                Open
                            </Button>

                        </Card.Body>
                    </Card>

                </Col>

            </Row>

        </Container>
    );
}

export default Dashboard;