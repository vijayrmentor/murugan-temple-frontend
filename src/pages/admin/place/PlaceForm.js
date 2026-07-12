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
    useNavigate
} from "react-router-dom";

import {
    createPlace
} from "../../../services/placeService";

import {
    getDistricts
} from "../../../services/districtService";


function PlaceForm() {

    const navigate = useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [districts, setDistricts] =
        useState([]);

    const [formData, setFormData] =
        useState({

            district_id: "",

            place_name: "",

            place_name_ta: "",

            place_code: "",

            pincode: "",

            display_order: 0,

            status: true

        });


    // =====================================
    // LOAD DISTRICTS
    // =====================================

    useEffect(() => {

        loadDistricts();

    }, []);


    const loadDistricts = async () => {

    try {

        const response = await getDistricts();

        console.log(response.data);

        const districtList =

            Array.isArray(response.data.data)

                ? response.data.data

                : Array.isArray(response.data)

                ? response.data

                : [];

        setDistricts(districtList);

    }
    catch (error) {

        console.log(error);

        alert("Unable to load districts.");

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
    // RESET FORM
    // =====================================

    const resetForm = () => {

        setFormData({

            district_id: "",

            place_name: "",

            place_name_ta: "",

            place_code: "",

            pincode: "",

            display_order: 0,

            status: true

        });

    };



    // =====================================
    // SAVE PLACE
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await createPlace(

                formData

            );

            alert(

                "Place created successfully."

            );

            resetForm();

            navigate(

                "/admin/place"

            );

        }
        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Unable to save place."

            );

        }
        finally {

            setLoading(false);

        }

    };
        return (

        <Card className="shadow">

            <Card.Header className="bg-success text-white">

                <h4 className="mb-0">

                    Add New Place

                </h4>

            </Card.Header>

            <Card.Body>

                <Form onSubmit={handleSubmit}>

                    <Row>

                        {/* District */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    District

                                </Form.Label>

                                <Form.Select

                                    name="district_id"

                                    value={formData.district_id}

                                    onChange={handleChange}

                                    required

                                >

                                    <option value="">

                                        -- Select District --

                                    </option>

                                    {

                                        districts.map(

                                            (district) => (

                                                <option

                                                    key={district.district_id}

                                                    value={district.district_id}

                                                >

                                                    {

                                                        district.district_name

                                                    }

                                                </option>

                                            )

                                        )

                                    }

                                </Form.Select>

                            </Form.Group>

                        </Col>



                        {/* Place Name */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Place Name

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="place_name"

                                    value={formData.place_name}

                                    onChange={handleChange}

                                    placeholder="Enter Place Name"

                                    required

                                />

                            </Form.Group>

                        </Col>

                    </Row>



                    <Row>

                        {/* Tamil Name */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Place Name (Tamil)

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="place_name_ta"

                                    value={formData.place_name_ta}

                                    onChange={handleChange}

                                    placeholder="இடத்தின் பெயர்"

                                    required

                                />

                            </Form.Group>

                        </Col>



                        {/* Place Code */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Place Code

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="place_code"

                                    value={formData.place_code}

                                    onChange={handleChange}

                                    placeholder="PL001"

                                />

                            </Form.Group>

                        </Col>

                    </Row>



                    <Row>

                        {/* Pincode */}

                        <Col md={4}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Pincode

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="pincode"

                                    value={formData.pincode}

                                    onChange={handleChange}

                                    placeholder="625001"

                                />

                            </Form.Group>

                        </Col>



                        {/* Display Order */}

                        <Col md={4}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Display Order

                                </Form.Label>

                                <Form.Control

                                    type="number"

                                    name="display_order"

                                    value={formData.display_order}

                                    onChange={handleChange}

                                />

                            </Form.Group>

                        </Col>



                        {/* Status */}

                        <Col md={4}>

                            <Form.Group className="mt-4">

                                <Form.Check

                                    type="checkbox"

                                    label="Active"

                                    name="status"

                                    checked={formData.status}

                                    onChange={handleChange}

                                />

                            </Form.Group>

                        </Col>

                    </Row>



                    <div className="mt-3">

                        <Button

                            type="submit"

                            variant="success"

                            disabled={loading}

                        >

                            {

                                loading

                                ?

                                <>

                                    <Spinner

                                        animation="border"

                                        size="sm"

                                        className="me-2"

                                    />

                                    Saving...

                                </>

                                :

                                "Save"

                            }

                        </Button>



                        <Button

                            type="button"

                            variant="secondary"

                            className="ms-2"

                            onClick={resetForm}

                        >

                            Reset

                        </Button>



                        <Button

                            type="button"

                            variant="danger"

                            className="ms-2"

                            onClick={() =>

                                navigate(

                                    "/admin/place"

                                )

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

export default PlaceForm;