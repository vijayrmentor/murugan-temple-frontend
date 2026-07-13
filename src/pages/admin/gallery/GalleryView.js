// src/pages/admin/gallery/GalleryView.js

import React,
{
    useEffect,
    useState
}
from "react";

import
{
    Card,
    Row,
    Col,
    Badge,
    Button,
    Spinner,
    Image
}
from "react-bootstrap";

import
{
    Link,
    useParams
}
from "react-router-dom";

import
{
    getGalleryById
}
from "../../../services/galleryService";

function GalleryView() {

    const { id } =
        useParams();

    const
        [gallery,
            setGallery] =
        useState(null);

    const
        [loading,
            setLoading] =
        useState(true);



    // =====================================
    // LOAD DATA
    // =====================================

    useEffect(() => {

        loadGallery();

    }, []);




    // =====================================
    // LOAD GALLERY
    // =====================================

    const loadGallery = async () => {

        try {

            setLoading(true);

            const response =
                await getGalleryById(id);

            setGallery(

                response.data.data

            );

        }
        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Unable to load gallery details."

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

                    Gallery Details

                </h4>

            </Card.Header>

            <Card.Body>

                {
                    loading ? (

                        <div
                            className="text-center py-5"
                        >

                            <Spinner
                                animation="border"
                                variant="primary"
                            />

                        </div>

                    ) : (

                        <Row>

                            {/* Gallery Image */}

                            <Col
                                md={4}
                                className="text-center mb-4"
                            >

                                {

                                    gallery?.image_path ? (

                                        <Image

                                            src={`http://localhost:5000/uploads/gallery/${gallery.image_path}`}

                                            thumbnail

                                            rounded

                                            fluid

                                            style={{

                                                maxHeight: "350px",

                                                objectFit: "cover"

                                            }}

                                        />

                                    ) : (

                                        <div

                                            className="border rounded d-flex align-items-center justify-content-center"

                                            style={{

                                                height: "350px",

                                                color: "#888"

                                            }}

                                        >

                                            No Image Available

                                        </div>

                                    )

                                }

                            </Col>



                            {/* Gallery Details */}

                            <Col
                                md={8}
                            >

                                <Row
                                    className="mb-3"
                                >

                                    <Col
                                        md={4}
                                    >

                                        <strong>

                                            Temple

                                        </strong>

                                    </Col>

                                    <Col
                                        md={8}
                                    >

                                        {

                                            gallery?.Temple?.temple_name ||

                                            "-"

                                        }

                                    </Col>

                                </Row>



                                <Row
                                    className="mb-3"
                                >

                                    <Col
                                        md={4}
                                    >

                                        <strong>

                                            Image Title

                                        </strong>

                                    </Col>

                                    <Col
                                        md={8}
                                    >

                                        {

                                            gallery?.image_title ||

                                            "-"

                                        }

                                    </Col>

                                </Row>



                                <Row
                                    className="mb-3"
                                >

                                    <Col
                                        md={4}
                                    >

                                        <strong>

                                            Image Title (Tamil)

                                        </strong>

                                    </Col>

                                    <Col
                                        md={8}
                                    >

                                        {

                                            gallery?.image_title_ta ||

                                            "-"

                                        }

                                    </Col>

                                </Row>



                                <Row
                                    className="mb-3"
                                >

                                    <Col
                                        md={4}
                                    >

                                        <strong>

                                            Description

                                        </strong>

                                    </Col>

                                    <Col
                                        md={8}
                                    >

                                        {

                                            gallery?.image_description ||

                                            "-"

                                        }

                                    </Col>

                                </Row>



                                <Row
                                    className="mb-3"
                                >

                                    <Col
                                        md={4}
                                    >

                                        <strong>

                                            Description (Tamil)

                                        </strong>

                                    </Col>

                                    <Col
                                        md={8}
                                    >

                                        {

                                            gallery?.image_description_ta ||

                                            "-"

                                        }

                                    </Col>

                                </Row>
                                                                {/* Display Order */}

                                <Row
                                    className="mb-3"
                                >

                                    <Col
                                        md={4}
                                    >

                                        <strong>

                                            Display Order

                                        </strong>

                                    </Col>

                                    <Col
                                        md={8}
                                    >

                                        {

                                            gallery?.display_order ??

                                            "-"

                                        }

                                    </Col>

                                </Row>



                                {/* Status */}

                                <Row
                                    className="mb-3"
                                >

                                    <Col
                                        md={4}
                                    >

                                        <strong>

                                            Status

                                        </strong>

                                    </Col>

                                    <Col
                                        md={8}
                                    >

                                        <Badge

                                            bg={

                                                gallery?.status

                                                    ? "success"

                                                    : "danger"

                                            }

                                        >

                                            {

                                                gallery?.status

                                                    ? "Active"

                                                    : "Inactive"

                                            }

                                        </Badge>

                                    </Col>

                                </Row>



                                {/* Created Date */}

                                <Row
                                    className="mb-3"
                                >

                                    <Col
                                        md={4}
                                    >

                                        <strong>

                                            Created Date

                                        </strong>

                                    </Col>

                                    <Col
                                        md={8}
                                    >

                                        {

                                            gallery?.created_at

                                                ? new Date(

                                                    gallery.created_at

                                                ).toLocaleString()

                                                : "-"

                                        }

                                    </Col>

                                </Row>



                                {/* Updated Date */}

                                <Row
                                    className="mb-3"
                                >

                                    <Col
                                        md={4}
                                    >

                                        <strong>

                                            Updated Date

                                        </strong>

                                    </Col>

                                    <Col
                                        md={8}
                                    >

                                        {

                                            gallery?.updated_at

                                                ? new Date(

                                                    gallery.updated_at

                                                ).toLocaleString()

                                                : "-"

                                        }

                                    </Col>

                                </Row>



                                <hr />



                                <div
                                    className="d-flex gap-2"
                                >

                                    {/* Back */}

                                    <Button

                                        as={Link}

                                        to="/admin/gallery"

                                        variant="secondary"

                                    >

                                        Back

                                    </Button>



                                    {/* Edit */}

                                    <Button

                                        as={Link}

                                        to={`/admin/gallery/edit/${gallery?.gallery_id}`}

                                        variant="warning"

                                    >

                                        Edit

                                    </Button>

                                </div>

                            </Col>

                        </Row>

                    )

                }

            </Card.Body>

        </Card>

    );

}

export default GalleryView;