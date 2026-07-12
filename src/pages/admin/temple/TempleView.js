import React, {
    useEffect,
    useState
} from "react";


import {
    Card,
    Row,
    Col,
    Button,
    Image,
    Spinner
} from "react-bootstrap";


import {
    useNavigate,
    useParams
} from "react-router-dom";


import {
    getTempleById
} from "../../../services/templeService";



function TempleView() {


    const {
        id
    } = useParams();


    const navigate =
        useNavigate();



    const [loading, setLoading] =
        useState(false);



    const [temple, setTemple] =
        useState(null);





    // ==============================
    // LOAD TEMPLE
    // ==============================

    useEffect(() => {

        loadTemple();

    }, [id]);





    const loadTemple = async () => {


        try {


            setLoading(true);


            const response =
                await getTempleById(id);



            setTemple(

                response.data.data ||

                response.data

            );


        }
        catch(error) {


            console.log(error);


            alert(
                "Unable to load temple details"
            );


        }
        finally {


            setLoading(false);


        }


    };





    if(loading) {


        return (

            <div className="text-center mt-5">

                <Spinner animation="border"/>

            </div>

        );


    }





    if(!temple) {


        return (

            <Card>

                <Card.Body>

                    Temple not found

                </Card.Body>

            </Card>

        );


    }





    return (


        <Card className="shadow">


            <Card.Header className="bg-info text-white">


                <h4 className="mb-0">

                    Temple Details

                </h4>


            </Card.Header>





            <Card.Body>


                <Row>


                    {/* Image */}

                    <Col md={4}>


                        {

                            temple.temple_image

                            &&

                            (

                                <Image

                                    src={
                                        `http://localhost:5000/uploads/${temple.temple_image}`
                                    }

                                    width="250"

                                    thumbnail

                                />

                            )

                        }


                    </Col>





                    {/* Details */}

                    <Col md={8}>


                        <h4>

                            {temple.temple_name}

                        </h4>


                        <h5>

                            {temple.temple_name_ta}

                        </h5>




                        <hr />



                        <p>

                            <strong>
                                District :
                            </strong>

                            {" "}

                            {
                                temple.district?.district_name
                                ||
                                temple.district_name_ta
                            }

                        </p>





                        <p>

                            <strong>
                                Place :
                            </strong>

                            {" "}

                            {
                                temple.place?.place_name
                                ||
                                temple.place_name_ta
                            }

                        </p>





                        <p>

                            <strong>
                                Address :
                            </strong>

                            <br/>

                            {
                                temple.address
                            }

                        </p>



                    </Col>


                </Row>





                <hr />





                <Row>


                    <Col md={6}>


                        <p>

                            <strong>
                                Description
                            </strong>

                        </p>


                        <p>

                            {
                                temple.description
                            }

                        </p>


                    </Col>





                    <Col md={6}>


                        <p>

                            <strong>
                                Description (Tamil)
                            </strong>

                        </p>


                        <p>

                            {
                                temple.description_ta
                            }

                        </p>


                    </Col>


                </Row>







                <hr />





                <Row>


                    <Col md={6}>


                        <p>

                            <strong>
                                Latitude :
                            </strong>

                            {" "}

                            {
                                temple.latitude
                            }

                        </p>



                    </Col>




                    <Col md={6}>


                        <p>

                            <strong>
                                Longitude :
                            </strong>

                            {" "}

                            {
                                temple.longitude
                            }

                        </p>


                    </Col>


                </Row>






                <p>

                    <strong>
                        Display Order :
                    </strong>

                    {" "}

                    {
                        temple.display_order
                    }

                </p>





                <p>

                    <strong>
                        Status :
                    </strong>

                    {" "}


                    {

                        temple.status

                        ?

                        <span className="text-success">
                            Active
                        </span>

                        :

                        <span className="text-danger">
                            Inactive
                        </span>

                    }


                </p>







                {

                    temple.youtube_url

                    &&

                    (

                        <p>


                            <strong>
                                YouTube :
                            </strong>


                            {" "}


                            <a

                                href={
                                    temple.youtube_url
                                }

                                target="_blank"

                                rel="noreferrer"

                            >

                                Watch Video

                            </a>


                        </p>


                    )

                }







                <Button

                    variant="secondary"

                    onClick={() =>
                        navigate("/admin/temples")
                    }

                >

                    Back

                </Button>





            </Card.Body>



        </Card>


    );


}



export default TempleView;