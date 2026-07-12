import React, {
    useEffect,
    useState
} from "react";

import {
    Card,
    Row,
    Col,
    Spinner,
    Button
} from "react-bootstrap";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import {
    getPlaceById
} from "../../../services/placeService";


function PlaceView() {

    const { id } =
        useParams();

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [place, setPlace] =
        useState(null);



    // =====================================
    // LOAD PLACE
    // =====================================

    useEffect(() => {

        loadPlace();

    }, [id]);



    const loadPlace = async () => {

        try {

            setLoading(true);

            const response =
                await getPlaceById(id);

            const placeData =

                response.data.data ||

                response.data;

            setPlace(

                placeData

            );

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to load place."

            );

        }
        finally {

            setLoading(false);

        }

    };
        if (loading) {

        return (

            <div className="text-center mt-5">

                <Spinner
                    animation="border"
                    variant="success"
                />

                <div className="mt-2">

                    Loading Place...

                </div>

            </div>

        );

    }


    if (!place) {

        return (

            <div className="text-center mt-5">

                <h5>

                    Place not found.

                </h5>

            </div>

        );

    }


    return (

        <Card className="shadow">

            <Card.Header className="bg-info text-white">

                <h4 className="mb-0">

                    Place Details

                </h4>

            </Card.Header>

            <Card.Body>

                <Row>

                    {/* District */}

                    <Col md={6}>

                        <div className="mb-3">

                            <strong>

                                District

                            </strong>

                            <div className="form-control bg-light">

                                {

                                    place.District
                                        ?.district_name ||

                                    "-"

                                }

                            </div>

                        </div>

                    </Col>



                    {/* Place Name */}

                    <Col md={6}>

                        <div className="mb-3">

                            <strong>

                                Place Name

                            </strong>

                            <div className="form-control bg-light">

                                {

                                    place.place_name

                                }

                            </div>

                        </div>

                    </Col>

                </Row>



                <Row>

                    {/* Tamil Name */}

                    <Col md={6}>

                        <div className="mb-3">

                            <strong>

                                Place Name (Tamil)

                            </strong>

                            <div className="form-control bg-light">

                                {

                                    place.place_name_ta

                                }

                            </div>

                        </div>

                    </Col>



                    {/* Place Code */}

                    <Col md={6}>

                        <div className="mb-3">

                            <strong>

                                Place Code

                            </strong>

                            <div className="form-control bg-light">

                                {

                                    place.place_code ||

                                    "-"

                                }

                            </div>

                        </div>

                    </Col>

                </Row>
                                    <Row>

                        {/* Pincode */}

                        <Col md={4}>

                            <div className="mb-3">

                                <strong>

                                    Pincode

                                </strong>

                                <div className="form-control bg-light">

                                    {

                                        place.pincode ||

                                        "-"

                                    }

                                </div>

                            </div>

                        </Col>



                        {/* Display Order */}

                        <Col md={4}>

                            <div className="mb-3">

                                <strong>

                                    Display Order

                                </strong>

                                <div className="form-control bg-light">

                                    {

                                        place.display_order

                                    }

                                </div>

                            </div>

                        </Col>



                        {/* Status */}

                        <Col md={4}>

                            <div className="mb-3">

                                <strong>

                                    Status

                                </strong>

                                <div>

                                    <span

                                        className={

                                            place.status

                                                ?

                                                "badge bg-success"

                                                :

                                                "badge bg-danger"

                                        }

                                    >

                                        {

                                            place.status

                                                ?

                                                "Active"

                                                :

                                                "Inactive"

                                        }

                                    </span>

                                </div>

                            </div>

                        </Col>

                    </Row>



                    <Row>

                        {/* Created Date */}

                        <Col md={6}>

                            <div className="mb-3">

                                <strong>

                                    Created Date

                                </strong>

                                <div className="form-control bg-light">

                                    {

                                        place.created_at

                                            ?

                                            new Date(

                                                place.created_at

                                            ).toLocaleString()

                                            :

                                            "-"

                                    }

                                </div>

                            </div>

                        </Col>



                        {/* Updated Date */}

                        <Col md={6}>

                            <div className="mb-3">

                                <strong>

                                    Updated Date

                                </strong>

                                <div className="form-control bg-light">

                                    {

                                        place.updated_at

                                            ?

                                            new Date(

                                                place.updated_at

                                            ).toLocaleString()

                                            :

                                            "-"

                                    }

                                </div>

                            </div>

                        </Col>

                    </Row>



                    <div className="mt-3">

                        <Button

                            variant="warning"

                            className="me-2"

                            onClick={() =>

                                navigate(

                                    `/admin/place/edit/${place.place_id}`

                                )

                            }

                        >

                            Edit

                        </Button>



                        <Button

                            variant="secondary"

                            onClick={() =>

                                navigate(

                                    "/admin/place"

                                )

                            }

                        >

                            Back

                        </Button>

                    </div>

            </Card.Body>

        </Card>

    );

}

export default PlaceView;