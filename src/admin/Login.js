// src/admin/Login.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { login } from "../services/authService";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await login(formData);

            if (response.data.success) {

                alert(response.data.message);

                navigate("/admin");
            }

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <Container className="mt-5">

            <Row className="justify-content-center">

                <Col md={4}>

                    <Card>

                        <Card.Header>
                            <h3 className="text-center">
                                Admin Login
                            </h3>
                        </Card.Header>

                        <Card.Body>

                            <Form onSubmit={handleSubmit}>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Username
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        placeholder="Enter Username"
                                        required
                                    />

                                </Form.Group>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Password
                                    </Form.Label>

                                    <Form.Control
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter Password"
                                        required
                                    />

                                </Form.Group>

                                <div className="d-grid">

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        disabled={loading}
                                    >
                                        {
                                            loading
                                                ? "Please Wait..."
                                                : "Login"
                                        }
                                    </Button>

                                </div>

                            </Form>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

        </Container>
    );
}

export default Login;