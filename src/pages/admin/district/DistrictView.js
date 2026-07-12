import React, {
    useEffect,
    useState
} from "react";

import {
    Card,
    Row,
    Col,
    Button,
    Spinner,
    Table
} from "react-bootstrap";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import {
    getDistrictById
} from "../../../services/districtService";


function DistrictView() {


    const {
        id
    } = useParams();


    const navigate = useNavigate();


    const [district, setDistrict] = useState(null);


    const [loading, setLoading] = useState(false);



    // ==========================
    // Load District
    // ==========================

    useEffect(() => {

        if (id) {

            loadDistrict();

        }

    }, [id]);



    const loadDistrict = async () => {


        try {


            setLoading(true);


            const response =
                await getDistrictById(id);



            setDistrict(
                response.data.data
            );


        }
        catch(error) {


            console.log(
                "District View Error : ",
                error
            );


            alert(
                "Unable to load district details"
            );


        }
        finally {


            setLoading(false);


        }


    };




    return (


        <Card className="shadow">


            <Card.Header
                className="bg-info text-white"
            >

                <Row>

                    <Col>

                        <h4 className="mb-0">

                            District Details

                        </h4>

                    </Col>


                    <Col
                        className="text-end"
                    >

                        <Button

                            variant="light"

                            onClick={() =>
                                navigate(
                                    "/admin/district"
                                )
                            }

                        >

                            Back

                        </Button>


                    </Col>


                </Row>


            </Card.Header>




            <Card.Body>


                {

                    loading

                    ?

                    <div
                        className="text-center"
                    >

                        <Spinner
                            animation="border"
                        />

                    </div>


                    :


                    district &&


                    <Table
                        bordered
                        responsive
                    >

                        <tbody>


                            <tr>

                                <th width="30%">
                                    District ID
                                </th>

                                <td>
                                    {
                                        district.district_id
                                    }
                                </td>

                            </tr>



                            <tr>

                                <th>
                                    District Name
                                </th>

                                <td>

                                    {
                                        district.district_name
                                    }

                                </td>

                            </tr>




                            <tr>

                                <th>
                                    District Name Tamil
                                </th>

                                <td>

                                    {
                                        district.district_name_ta
                                    }

                                </td>

                            </tr>




                            <tr>

                                <th>
                                    District Code
                                </th>

                                <td>

                                    {
                                        district.district_code
                                    }

                                </td>

                            </tr>




                            <tr>

                                <th>
                                    Display Order
                                </th>

                                <td>

                                    {
                                        district.display_order
                                    }

                                </td>

                            </tr>




                            <tr>

                                <th>
                                    Status
                                </th>

                                <td>

                                    {

                                        district.status

                                        ?

                                        <span className="badge bg-success">

                                            Active

                                        </span>


                                        :


                                        <span className="badge bg-danger">

                                            Inactive

                                        </span>

                                    }

                                </td>

                            </tr>




                            <tr>

                                <th>
                                    Created Date
                                </th>

                                <td>

                                    {
                                        new Date(
                                            district.created_at
                                        ).toLocaleString()
                                    }

                                </td>

                            </tr>




                            <tr>

                                <th>
                                    Updated Date
                                </th>

                                <td>

                                    {
                                        new Date(
                                            district.updated_at
                                        ).toLocaleString()
                                    }

                                </td>

                            </tr>


                        </tbody>


                    </Table>


                }


            </Card.Body>


        </Card>


    );


}


export default DistrictView;