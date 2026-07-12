// frontend/src/pages/admin/DistrictForm.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Card,
    Form,
    Button,
    Row,
    Col
} from "react-bootstrap";

// IMPORTANT:
// Import the named export, not districtService
import {
    createDistrict
} from "../../../services/districtService";

const DistrictForm = () => {

    const navigate = useNavigate();

    const [district, setDistrict] = useState({

        district_name: "",

        district_name_ta: "",

        district_code: "",

        display_order: 0,

        status: true
    });

    const [loading, setLoading] =
        useState(false);

    const handleChange = (e) => {

        const {
            name,
            value,
            type,
            checked
        } = e.target;

        setDistrict({

            ...district,

            [name]:
                type === "checkbox"
                    ? checked
                    : value
        });
    };

    const handleSubmit =
        async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            // Use createDistrict directly
            await createDistrict(
                district
            );

            alert(
                "District created successfully"
            );

            navigate(
                "/admin/districts"
            );

        }
        catch (error) {

            console.error(error);

            alert(
                error?.response?.data?.message ||
                "Failed to create district"
            );
        }
        finally {

            setLoading(false);
        }
    };

    return (

        <div className="container mt-4">

            <Card>

                <Card.Header className="bg-success text-white">

                    <h4>
                        Add District
                    </h4>

                </Card.Header>

                <Card.Body>

                    <Form onSubmit={handleSubmit}>

                        <Row>

                            <Col md={6}>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        District Name
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="district_name"
                                        value={district.district_name}
                                        onChange={handleChange}
                                        required
                                    />

                                </Form.Group>

                            </Col>

                            <Col md={6}>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        District Name (Tamil)
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="district_name_ta"
                                        value={district.district_name_ta}
                                        onChange={handleChange}
                                        required
                                    />

                                </Form.Group>

                            </Col>

                        </Row>

                        <Row>

                            <Col md={4}>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        District Code
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="district_code"
                                        value={district.district_code}
                                        onChange={handleChange}
                                    />

                                </Form.Group>

                            </Col>

                            <Col md={4}>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Display Order
                                    </Form.Label>

                                    <Form.Control
                                        type="number"
                                        name="display_order"
                                        value={district.display_order}
                                        onChange={handleChange}
                                    />

                                </Form.Group>

                            </Col>

                            <Col md={4}>

                                <Form.Group className="mt-4">

                                    <Form.Check
                                        type="checkbox"
                                        label="Active"
                                        name="status"
                                        checked={district.status}
                                        onChange={handleChange}
                                    />

                                </Form.Group>

                            </Col>

                        </Row>

                        <Button
                            type="submit"
                            variant="success"
                            disabled={loading}
                        >
                            {
                                loading
                                    ? "Saving..."
                                    : "Save"
                            }
                        </Button>

                    </Form>

                </Card.Body>

            </Card>

        </div>
    );
};

export default DistrictForm;