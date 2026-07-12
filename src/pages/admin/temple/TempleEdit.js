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
    Image,
    Container
} from "react-bootstrap";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import {
    getTempleById,
    updateTemple
} from "../../../services/templeService";

import {
    getDistricts
} from "../../../services/districtService";

import {
    getPlaces
} from "../../../services/placeService";


function TempleEdit() {

    const { id } = useParams();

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

    const [currentImage, setCurrentImage] =
        useState("");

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
    // LOAD DATA
    // =====================================

    useEffect(() => {

        loadDistricts();

        loadTemple();

    }, [id]);



    // =====================================
    // LOAD TEMPLE
    // =====================================

    const loadTemple = async () => {

        try {

            setLoading(true);

            const response =
                await getTempleById(id);

            const temple =
                response.data.data ||
                response.data;

            setFormData({

                district_id:
                    temple.district_id,

                place_id:
                    temple.place_id,

                temple_name:
                    temple.temple_name,

                temple_name_ta:
                    temple.temple_name_ta,

                description:
                    temple.description || "",

                description_ta:
                    temple.description_ta || "",

                address:
                    temple.address || "",

                youtube_url:
                    temple.youtube_url || "",

                latitude:
                    temple.latitude || "",

                longitude:
                    temple.longitude || "",

                display_order:
                    temple.display_order,

                status:
                    temple.status

            });

            setCurrentImage(

                temple.temple_image

            );

            if (

                temple.district_id

            ) {

                await loadPlaces(

                    temple.district_id

                );

            }

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to load temple."

            );

        }
        finally {

            setLoading(false);

        }

    };



    // =====================================
    // LOAD DISTRICTS
    // =====================================

    const loadDistricts = async () => {

        try {

            const response =
                await getDistricts();

            setDistricts(

                response.data.data ||

                response.data

            );

        }
        catch (error) {

            console.log(error);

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

            setPlaces(

                response.data.data ||

                response.data

            );

        }
        catch (error) {

            console.log(error);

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
    // UPDATE TEMPLE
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
            // NEW IMAGE (OPTIONAL)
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
            // UPDATE
            // ==========================

            await updateTemple(

                id,

                data

            );

            alert(

                "Temple updated successfully."

            );

            navigate(

                "/admin/temple"

            );

        }
        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Unable to update temple."

            );

        }
        finally {

            setLoading(false);

        }

    };
        return (

    <Container className="mt-4">

        <Card className="shadow">

            <Card.Header className="bg-warning">

                <h4 className="mb-0">
                    Edit Temple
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



                        {/* Description Tamil */}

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
                    {/* Address */}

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

        placeholder="Enter temple address"

    />

</Form.Group>



{/* Current Image */}

<Form.Group className="mb-3">

    <Form.Label>
        Current Image
    </Form.Label>


    {
        currentImage ?

        (

            <div>

                <Image

                    src={`http://localhost:5000/uploads/temples/${currentImage}`}

                    width="200"

                    thumbnail

                    alt="Temple"

                />

            </div>

        )

        :

        (

            <p>
                No Image Available
            </p>

        )

    }


</Form.Group>




{/* New Image Upload */}

<Form.Group className="mb-3">

    <Form.Label>
        Upload New Image
    </Form.Label>


    <Form.Control

        type="file"

        accept="image/*"

        onChange={handleImageChange}

    />


</Form.Group>





{/* New Image Preview */}

{

    previewImage &&

    (

        <Form.Group className="mb-3">


            <Form.Label>
                New Image Preview
            </Form.Label>


            <div>


                <Image

                    src={previewImage}

                    width="200"

                    thumbnail

                    alt="Preview"

                />


            </div>


        </Form.Group>

    )

}






{/* YouTube URL */}

<Form.Group className="mb-3">


    <Form.Label>
        YouTube URL
    </Form.Label>


    <Form.Control

        type="text"

        name="youtube_url"

        value={formData.youtube_url}

        onChange={handleChange}

        placeholder="https://youtube.com/..."

    />


</Form.Group>





<Row>


    {/* Latitude */}

    <Col md={6}>


        <Form.Group className="mb-3">


            <Form.Label>
                Latitude
            </Form.Label>


            <Form.Control

                type="text"

                name="latitude"

                value={formData.latitude}

                onChange={handleChange}

                placeholder="Example: 9.9252"

            />


        </Form.Group>


    </Col>





    {/* Longitude */}

    <Col md={6}>


        <Form.Group className="mb-3">


            <Form.Label>
                Longitude
            </Form.Label>


            <Form.Control

                type="text"

                name="longitude"

                value={formData.longitude}

                onChange={handleChange}

                placeholder="Example: 78.1198"

            />


        </Form.Group>


    </Col>


</Row>







<Row>


    {/* Display Order */}

    <Col md={6}>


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

    <Col md={6}>


        <Form.Group className="mb-3 mt-4">


            <Form.Check


                type="checkbox"


                label="Active Status"


                name="status"


                checked={formData.status}


                onChange={handleChange}


            />


        </Form.Group>


    </Col>



</Row>







{/* Buttons */}


<div className="d-flex gap-2">


    <Button

        type="submit"

        variant="primary"

        disabled={loading}

    >


        {

            loading

            ?

            <>

                <Spinner

                    size="sm"

                    animation="border"

                    className="me-2"

                />


                Updating...


            </>


            :

            "Update Temple"

        }


    </Button>





    <Button


        type="button"


        variant="secondary"


        onClick={() =>

            navigate("/admin/temples")

        }


    >


        Cancel


    </Button>


</div>
  </Form>

            </Card.Body>

        </Card>

    </Container>

    );

}

export default TempleEdit;

