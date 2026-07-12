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
    Spinner
} from "react-bootstrap";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import {
    getDistrictById,
    updateDistrict
} from "../../../services/districtService";


function DistrictEdit() {

    const {
        id
    } = useParams();


    const navigate = useNavigate();


    const [loading, setLoading] = useState(false);


    const [formData, setFormData] = useState({

        district_name: "",

        district_name_ta: "",

        district_code: "",

        display_order: 0,

        status: true

    });



    // ==========================
    // Get District Details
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


            const district =
                response.data.data;



            setFormData({

                district_name:
                    district.district_name || "",


                district_name_ta:
                    district.district_name_ta || "",


                district_code:
                    district.district_code || "",


                display_order:
                    district.display_order || 0,


                status:
                    district.status ?? true

            });


        }
        catch (error) {

            console.log(
                error
            );

            alert(
                "Unable to load district"
            );

        }
        finally {

            setLoading(false);

        }

    };




    // ==========================
    // Input Change
    // ==========================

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





    // ==========================
    // Update District
    // ==========================

    const handleSubmit = async (e) => {

        e.preventDefault();


        try {

            setLoading(true);


            await updateDistrict(

                id,

                formData

            );


            alert(
                "District updated successfully"
            );


            navigate(
                "/admin/district"
            );


        }
        catch (error) {


            console.log(
                error
            );


            alert(
                error.response?.data?.message ||
                "Update failed"
            );


        }
        finally {

            setLoading(false);

        }

    };





    return (

        <Card className="shadow">


            <Card.Header
                className="bg-warning"
            >

                <h4 className="mb-0">

                    Edit District

                </h4>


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


                        <Form
                            onSubmit={handleSubmit}
                        >


                            <Row>


                                <Col md={6}>


                                    <Form.Group
                                        className="mb-3"
                                    >

                                        <Form.Label>

                                            District Name

                                        </Form.Label>


                                        <Form.Control

                                            type="text"

                                            name="district_name"

                                            value={
                                                formData.district_name
                                            }

                                            onChange={
                                                handleChange
                                            }

                                            required

                                        />


                                    </Form.Group>


                                </Col>




                                <Col md={6}>


                                    <Form.Group
                                        className="mb-3"
                                    >

                                        <Form.Label>

                                            District Name Tamil

                                        </Form.Label>


                                        <Form.Control

                                            type="text"

                                            name="district_name_ta"

                                            value={
                                                formData.district_name_ta
                                            }

                                            onChange={
                                                handleChange
                                            }

                                            required

                                        />


                                    </Form.Group>


                                </Col>


                            </Row>




                            <Row>


                                <Col md={4}>


                                    <Form.Group
                                        className="mb-3"
                                    >

                                        <Form.Label>

                                            District Code

                                        </Form.Label>


                                        <Form.Control

                                            type="text"

                                            name="district_code"

                                            value={
                                                formData.district_code
                                            }

                                            onChange={
                                                handleChange
                                            }

                                        />


                                    </Form.Group>


                                </Col>





                                <Col md={4}>


                                    <Form.Group
                                        className="mb-3"
                                    >

                                        <Form.Label>

                                            Display Order

                                        </Form.Label>


                                        <Form.Control

                                            type="number"

                                            name="display_order"

                                            value={
                                                formData.display_order
                                            }

                                            onChange={
                                                handleChange
                                            }

                                        />


                                    </Form.Group>


                                </Col>





                                <Col md={4}>


                                    <Form.Group
                                        className="mt-4"
                                    >

                                        <Form.Check

                                            type="checkbox"

                                            label="Active"

                                            name="status"

                                            checked={
                                                formData.status
                                            }

                                            onChange={
                                                handleChange
                                            }

                                        />


                                    </Form.Group>


                                </Col>


                            </Row>





                            <Button

                                type="submit"

                                variant="warning"

                            >

                                Update

                            </Button>





                            <Button

                                type="button"

                                variant="secondary"

                                className="ms-2"

                                onClick={() =>
                                    navigate(
                                        "/admin/district"
                                    )
                                }

                            >

                                Cancel

                            </Button>



                        </Form>


                }


            </Card.Body>


        </Card>

    );

}


export default DistrictEdit;