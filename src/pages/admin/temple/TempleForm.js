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
    createTemple
} from "../../../services/templeService";

import {
    getDistricts
} from "../../../services/districtService";

import {
    getPlaces
} from "../../../services/placeService";


function TempleForm() {

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [districts, setDistricts] =
        useState([]);

    const [places, setPlaces] =
        useState([]);

    const [selectedImage, setSelectedImage] =
        useState(null);

    const [previewImage, setPreviewImage] =
        useState(null);

    const [formData, setFormData] =
        useState({

            district_id: "",

            place_id: "",

            temple_name: "",

            temple_name_ta: "",

            description: "",

            description_ta: "",

            address: "",

            youtube_url: "",

            latitude: "",

            longitude: "",

            display_order: 0,

            status: true

        });


    // =====================================
    // LOAD INITIAL DATA
    // =====================================

    useEffect(() => {

        loadDistricts();

        loadPlaces();

    }, []);



    // =====================================
    // LOAD DISTRICTS
    // =====================================

    const loadDistricts = async () => {

        try {

            const response =
                await getDistricts();

            const districtList =

                response.data.data ||

                response.data;

            setDistricts(

                districtList

            );

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to load districts."

            );

        }

    };



    // =====================================
    // LOAD PLACES
    // =====================================

    const loadPlaces = async (

        districtId = ""

    ) => {

        try {

            let response;

            if (districtId) {

                response =
                    await getPlaces(

                        1,

                        100,

                        districtId

                    );

            }
            else {

                response =
                    await getPlaces(

                        1,

                        100

                    );

            }

            const placeList =

                response.data.data ||

                response.data;

            setPlaces(

                placeList

            );

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to load places."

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
    // DISTRICT CHANGE
    // =====================================

    const handleDistrictChange = async (e) => {

        const districtId =
            e.target.value;

        setFormData({

            ...formData,

            district_id: districtId,

            place_id: ""

        });

        if (districtId) {

            await loadPlaces(

                districtId

            );

        }
        else {

            setPlaces([]);

        }

    };



    // =====================================
    // IMAGE CHANGE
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

            district_id: "",

            place_id: "",

            temple_name: "",

            temple_name_ta: "",

            description: "",

            description_ta: "",

            address: "",

            youtube_url: "",

            latitude: "",

            longitude: "",

            display_order: 0,

            status: true

        });

        setSelectedImage(

            null

        );

        setPreviewImage(

            null

        );

        loadPlaces();

    };
        // =====================================
    // SAVE TEMPLE
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const data =
                new FormData();

            data.append(

                "district_id",

                formData.district_id

            );

            data.append(

                "place_id",

                formData.place_id

            );

            data.append(

                "temple_name",

                formData.temple_name

            );

            data.append(

                "temple_name_ta",

                formData.temple_name_ta

            );

            data.append(

                "description",

                formData.description

            );

            data.append(

                "description_ta",

                formData.description_ta

            );

            data.append(

                "address",

                formData.address

            );

            data.append(

                "youtube_url",

                formData.youtube_url

            );

            data.append(

                "latitude",

                formData.latitude

            );

            data.append(

                "longitude",

                formData.longitude

            );

            data.append(

                "display_order",

                formData.display_order

            );

            data.append(

                "status",

                formData.status

            );

            // ==========================
            // IMAGE
            // ==========================

            if (

                selectedImage

            ) {

                data.append(

                    "temple_image",

                    selectedImage

                );

            }

            // ==========================
            // SAVE
            // ==========================

            await createTemple(

                data

            );

            alert(

                "Temple created successfully."

            );

            resetForm();

            navigate(

                "/admin/temple"

            );

        }
        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Unable to save temple."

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

                    Add Temple

                </h4>

            </Card.Header>

            <Card.Body>

                <Form
                    onSubmit={handleSubmit}
                    encType="multipart/form-data"
                >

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

                                    onChange={handleDistrictChange}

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



                        {/* Place */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Place

                                </Form.Label>

                                <Form.Select

                                    name="place_id"

                                    value={formData.place_id}

                                    onChange={handleChange}

                                    required

                                >

                                    <option value="">

                                        -- Select Place --

                                    </option>

                                    {

                                        places.map(

                                            (place) => (

                                                <option

                                                    key={place.place_id}

                                                    value={place.place_id}

                                                >

                                                    {

                                                        place.place_name

                                                    }

                                                </option>

                                            )

                                        )

                                    }

                                </Form.Select>

                            </Form.Group>

                        </Col>

                    </Row>



                    <Row>

                        {/* Temple Name */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Temple Name

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="temple_name"

                                    value={formData.temple_name}

                                    onChange={handleChange}

                                    placeholder="Enter Temple Name"

                                    required

                                />

                            </Form.Group>

                        </Col>



                        {/* Temple Name Tamil */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Temple Name (Tamil)

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="temple_name_ta"

                                    value={formData.temple_name_ta}

                                    onChange={handleChange}

                                    placeholder="கோவில் பெயர்"

                                    required

                                />

                            </Form.Group>

                        </Col>

                    </Row>



                    <Row>

                        {/* Description */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Description

                                </Form.Label>

                                <Form.Control

                                    as="textarea"

                                    rows={5}

                                    name="description"

                                    value={formData.description}

                                    onChange={handleChange}

                                    placeholder="Temple Description"

                                />

                            </Form.Group>

                        </Col>



                        {/* Tamil Description */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Description (Tamil)

                                </Form.Label>

                                <Form.Control

                                    as="textarea"

                                    rows={5}

                                    name="description_ta"

                                    value={formData.description_ta}

                                    onChange={handleChange}

                                    placeholder="கோவில் விளக்கம்"

                                />

                            </Form.Group>

                        </Col>

                    </Row>
                                        <Row>

                        {/* Address */}

                        <Col md={12}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Address

                                </Form.Label>

                                <Form.Control

                                    as="textarea"

                                    rows={3}

                                    name="address"

                                    value={formData.address}

                                    onChange={handleChange}

                                    placeholder="Temple Address"

                                />

                            </Form.Group>

                        </Col>

                    </Row>



                    <Row>

                        {/* Temple Image */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Temple Image

                                </Form.Label>

                                <Form.Control

                                    type="file"

                                    accept="image/*"

                                    onChange={handleImageChange}

                                />

                            </Form.Group>

                        </Col>



                        {/* Image Preview */}

                        <Col md={6}>

                            {

                                previewImage && (

                                    <div className="mb-3">

                                        <Form.Label>

                                            Preview

                                        </Form.Label>

                                        <br />

                                        <Image

                                            src={previewImage}

                                            thumbnail

                                            style={{

                                                width: "220px",

                                                height: "180px",

                                                objectFit: "cover"

                                            }}

                                        />

                                    </div>

                                )

                            }

                        </Col>

                    </Row>



                    <Row>

                        {/* YouTube URL */}

                        <Col md={6}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    YouTube URL

                                </Form.Label>

                                <Form.Control

                                    type="url"

                                    name="youtube_url"

                                    value={formData.youtube_url}

                                    onChange={handleChange}

                                    placeholder="https://www.youtube.com/watch?v=..."

                                />

                            </Form.Group>

                        </Col>



                        {/* Latitude */}

                        <Col md={3}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Latitude

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="latitude"

                                    value={formData.latitude}

                                    onChange={handleChange}

                                    placeholder="9.9195"

                                />

                            </Form.Group>

                        </Col>



                        {/* Longitude */}

                        <Col md={3}>

                            <Form.Group className="mb-3">

                                <Form.Label>

                                    Longitude

                                </Form.Label>

                                <Form.Control

                                    type="text"

                                    name="longitude"

                                    value={formData.longitude}

                                    onChange={handleChange}

                                    placeholder="78.1193"

                                />

                            </Form.Group>

                        </Col>

                    </Row>



                    <Row>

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

                            disabled={loading}

                        >

                            Reset

                        </Button>



                        <Button

                            type="button"

                            variant="danger"

                            className="ms-2"

                            onClick={() =>

                                navigate(

                                    "/admin/temple"

                                )

                            }

                            disabled={loading}

                        >

                            Cancel

                        </Button>

                    </div>

                </Form>

            </Card.Body>

        </Card>

    );

}

export default TempleForm;