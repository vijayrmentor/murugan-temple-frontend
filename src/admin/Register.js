// src/admin/Register.js

import React, { useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    Form,
    Button
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { register } from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        username: "",
        password: "",
        full_name: "",
        email: ""

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value

        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response =
                await register(formData);

            alert(
                response.data.message
            );

            navigate(
                "/admin/login"
            );

        }
        catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration Failed"
            );
        }
    };

    return (

        <Container className="mt-5">

            <Row className="justify-content-center">

                <Col md={5}>

                    <Card>

                        <Card.Header>
                            <h3 className="text-center">
                                Admin Register
                            </h3>
                        </Card.Header>

                        <Card.Body>

                            <Form onSubmit={handleSubmit}>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Full Name
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="full_name"
                                        value={formData.full_name}
                                        onChange={handleChange}
                                        required
                                    />

                                </Form.Group>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Email
                                    </Form.Label>

                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />

                                </Form.Group>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Username
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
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
                                        required
                                    />

                                </Form.Group>

                                <Button
                                    type="submit"
                                    className="w-100"
                                >
                                    Register
                                </Button>

                            </Form>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

        </Container>
    );
}

export default Register;