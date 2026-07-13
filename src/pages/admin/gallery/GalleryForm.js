// src/pages/admin/gallery/GalleryForm.js

import React, {
    useEffect,
    useState
} from "react";

import {
    Card,
    Form,
    Button,
    Row,
    Col,
    Spinner,
    Image
} from "react-bootstrap";

import {
    useNavigate
} from "react-router-dom";

import {
    createGallery
} from "../../../services/galleryService";

import {
    getTemples
} from "../../../services/templeService";

function GalleryForm() {

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [temples, setTemples] =
        useState([]);

    const [selectedImage, setSelectedImage] =
        useState(null);

    const [previewImage, setPreviewImage] =
        useState(null);

    const [formData, setFormData] =
        useState({

            temple_id: "",

            image_title: "",

            image_title_ta: "",

            image_description: "",

            image_description_ta: "",

            display_order: 0,

            status: true

        });



    // =====================================
    // LOAD DATA
    // =====================================

    useEffect(() => {

        loadTemples();

    }, []);




    // =====================================
    // LOAD TEMPLES
    // =====================================

    const loadTemples = async () => {

        try {

            const response =
                await getTemples(
                    1,
                    1000
                );

            setTemples(

                response.data.data ||

                response.data

            );

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to load temples."

            );

        }

    };
        // =====================================
    // HANDLE INPUT CHANGE
    // =====================================

    const handleChange = (e) => {

        const {

            name,

            value,

            type,

            checked

        } = e.target;

        setFormData({

            ...formData,

            [name]:

                type === "checkbox"

                    ? checked

                    : value

        });

    };



    // =====================================
    // HANDLE IMAGE CHANGE
    // =====================================

    const handleImageChange = (e) => {

        const file =
            e.target.files[0];

        if (!file) {

            return;

        }

        setSelectedImage(

            file

        );

        setPreviewImage(

            URL.createObjectURL(

                file

            )

        );

    };



    // =====================================
    // RESET FORM
    // =====================================

    const resetForm = () => {

        setFormData({

            temple_id: "",

            image_title: "",

            image_title_ta: "",

            image_description: "",

            image_description_ta: "",

            display_order: 0,

            status: true

        });

        setSelectedImage(

            null

        );

        setPreviewImage(

            null

        );

        // Clear file input (if present)

        const fileInput =
            document.getElementById(

                "galleryImage"

            );

        if (fileInput) {

            fileInput.value = "";

        }

    };
        // =====================================
    // HANDLE SUBMIT
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        // =============================
        // IMAGE VALIDATION
        // =============================

        if (!selectedImage) {

            alert("Please select a gallery image.");

            return;

        }

        try {

            setLoading(true);

            const data = new FormData();

            data.append(
                "temple_id",
                formData.temple_id
            );

            data.append(
                "image_title",
                formData.image_title
            );

            data.append(
                "image_title_ta",
                formData.image_title_ta
            );

            data.append(
                "image_description",
                formData.image_description
            );

            data.append(
                "image_description_ta",
                formData.image_description_ta
            );

            data.append(
                "display_order",
                formData.display_order
            );

            data.append(
                "status",
                formData.status
            );

            // Upload Image
            data.append(
                "image_path",
                selectedImage
            );

            const response =
                await createGallery(data);

            if (response.data.success) {

                alert(
                    response.data.message ||
                    "Gallery image uploaded successfully."
                );

                resetForm();

                navigate("/admin/gallery");

            }
            else {

                alert(
                    response.data.message ||
                    "Unable to save gallery."
                );

            }

        }
        catch (error) {

            console.error(error);

            alert(

                error.response?.data?.message ||

                "Failed to upload gallery image."

            );

        }
        finally {

            setLoading(false);

        }

    };
        return (

        <Card
            className="shadow"
        >

            <Card.Header
                className="bg-primary text-white"
            >

                <h4
                    className="mb-0"
                >

                    Add Gallery Image

                </h4>

            </Card.Header>

            <Card.Body>

                <Form
                    onSubmit={handleSubmit}
                    encType="multipart/form-data"
                >

                    <Row>

                        {/* Temple */}

                        <Col
                            md={6}
                            className="mb-3"
                        >

                            <Form.Group>

                                <Form.Label>

                                    Temple
                                    <span className="text-danger">
                                        *
                                    </span>

                                </Form.Label>

                                <Form.Select

                                    name="temple_id"

                                    value={formData.temple_id}

                                    onChange={handleChange}

                                    required
                                >

                                    <option value="">

                                        -- Select Temple --

                                    </option>

                                    {

                                        temples.map(

                                            (temple) => (

                                                <option

                                                    key={
                                                        temple.temple_id
                                                    }

                                                    value={
                                                        temple.temple_id
                                                    }

                                                >

                                                    {

                                                        temple.temple_name

                                                    }

                                                </option>

                                            )

                                        )

                                    }

                                </Form.Select>

                            </Form.Group>

                        </Col>



                        {/* Image Title */}

                        <Col
                            md={6}
                            className="mb-3"
                        >

                            <Form.Group>

                                <Form.Label>

                                    Image Title
                                    <span className="text-danger">
                                        *
                                    </span>

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="image_title"

                                    value={formData.image_title}

                                    onChange={handleChange}

                                    placeholder="Enter Image Title"

                                    required

                                />

                            </Form.Group>

                        </Col>

                    </Row>



                    <Row>

                        {/* Tamil Image Title */}

                        <Col
                            md={6}
                            className="mb-3"
                        >

                            <Form.Group>

                                <Form.Label>

                                    Image Title (Tamil)

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="image_title_ta"

                                    value={formData.image_title_ta}

                                    onChange={handleChange}

                                    placeholder="படத்தின் தலைப்பு"

                                />

                            </Form.Group>

                        </Col>

                    </Row>



                    <Row>

                        {/* Image Description */}

                        <Col
                            md={6}
                            className="mb-3"
                        >

                            <Form.Group>

                                <Form.Label>

                                    Image Description

                                </Form.Label>

                                <Form.Control

                                    as="textarea"

                                    rows={4}

                                    name="image_description"

                                    value={formData.image_description}

                                    onChange={handleChange}

                                    placeholder="Enter Image Description"

                                />

                            </Form.Group>

                        </Col>



                        {/* Tamil Image Description */}

                        <Col
                            md={6}
                            className="mb-3"
                        >

                            <Form.Group>

                                <Form.Label>

                                    Image Description (Tamil)

                                </Form.Label>

                                <Form.Control

                                    as="textarea"

                                    rows={4}

                                    name="image_description_ta"

                                    value={formData.image_description_ta}

                                    onChange={handleChange}

                                    placeholder="படத்தின் விளக்கம்"

                                />

                            </Form.Group>

                        </Col>

                    </Row>
                                        <Row>

                        {/* Gallery Image */}

                        <Col
                            md={6}
                            className="mb-3"
                        >

                            <Form.Group>

                                <Form.Label>

                                    Gallery Image
                                    <span className="text-danger">*</span>

                                </Form.Label>

                                <Form.Control

                                    id="galleryImage"

                                    type="file"

                                    accept="image/*"

                                    onChange={handleImageChange}

                                    required

                                />

                            </Form.Group>

                        </Col>



                        {/* Image Preview */}

                        <Col
                            md={6}
                            className="mb-3 text-center"
                        >

                            <Form.Label>

                                Image Preview

                            </Form.Label>

                            <div>

                                {

                                    previewImage ? (

                                        <Image

                                            src={previewImage}

                                            thumbnail

                                            rounded

                                            style={{

                                                width: "220px",

                                                height: "220px",

                                                objectFit: "cover"

                                            }}

                                        />

                                    ) : (

                                        <div

                                            className="border rounded d-flex align-items-center justify-content-center"

                                            style={{

                                                width: "220px",

                                                height: "220px",

                                                margin: "0 auto",

                                                color: "#888"

                                            }}

                                        >

                                            No Image Selected

                                        </div>

                                    )

                                }

                            </div>

                        </Col>

                    </Row>



                    <Row>

                        {/* Display Order */}

                        <Col
                            md={4}
                            className="mb-3"
                        >

                            <Form.Group>

                                <Form.Label>

                                    Display Order

                                </Form.Label>

                                <Form.Control

                                    type="number"

                                    min="0"

                                    name="display_order"

                                    value={formData.display_order}

                                    onChange={handleChange}

                                />

                            </Form.Group>

                        </Col>



                        {/* Status */}

                        <Col
                            md={4}
                            className="mb-3 d-flex align-items-center"
                        >

                            <Form.Check

                                type="checkbox"

                                name="status"

                                label="Active"

                                checked={formData.status}

                                onChange={handleChange}

                            />

                        </Col>

                    </Row>



                    <hr />



                    <div
                        className="d-flex gap-2"
                    >

                        {/* Save */}

                        <Button

                            type="submit"

                            variant="success"

                            disabled={loading}

                        >

                            {

                                loading ? (

                                    <>

                                        <Spinner

                                            animation="border"

                                            size="sm"

                                            className="me-2"

                                        />

                                        Saving...

                                    </>

                                ) : (

                                    "Save"

                                )

                            }

                        </Button>



                        {/* Reset */}

                        <Button

                            variant="warning"

                            type="button"

                            onClick={resetForm}

                        >

                            Reset

                        </Button>



                        {/* Cancel */}

                        <Button

                            variant="secondary"

                            type="button"

                            onClick={() =>

                                navigate("/admin/gallery")

                            }

                        >

                            Cancel

                        </Button>

                    </div>

                </Form>

            </Card.Body>

        </Card>

    );

}

export default GalleryForm;