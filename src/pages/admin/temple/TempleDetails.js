import React, {
    useEffect,
    useState
} from "react";
import {
    Card,
    Row,
    Col,
    Form,
    Button
} from "react-bootstrap";

import {
    useNavigate
} from "react-router-dom";

import PaginationComponent from "../../../components/Pagination";

import {
    getTemples,
    searchTemples
} from "../../../services/templeService";

import {
    getDistricts
} from "../../../services/districtService";

import {
    getPlaces
} from "../../../services/placeService";


function TempleDetails() {

    const navigate =
        useNavigate();

    // ===============================
    // STATE
    // ===============================

    const [temples, setTemples] =
        useState([]);

    const [districts, setDistricts] =
        useState([]);

    const [places, setPlaces] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [searchText, setSearchText] =
        useState("");

    const [districtId, setDistrictId] =
        useState("");

    const [placeId, setPlaceId] =
        useState("");

    const [page, setPage] =
        useState(1);

    const [limit] =
        useState(10);

    const [totalPages, setTotalPages] =
        useState(1);


    // ===============================
    // LOAD INITIAL DATA
    // ===============================

    useEffect(() => {

        loadDistricts();

    }, []);


    // ===============================
    // AUTO SEARCH
    // ===============================

    useEffect(() => {

        loadTemples();

    }, [

        searchText,

        districtId,

        placeId,

        page

    ]);


    // ===============================
    // LOAD DISTRICTS
    // ===============================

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


    // ===============================
    // LOAD PLACES
    // ===============================

    const loadPlaces = async (

        district = ""

    ) => {

        try {

            let response;

            if (district) {

                response =
                    await getPlaces(

                        1,

                        100,

                        district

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


    // ===============================
    // LOAD TEMPLES
    // ===============================

    const loadTemples = async () => {

        try {

            setLoading(true);

            let response;

            if (

                searchText ||

                districtId ||

                placeId

            ) {

                response =
                    await searchTemples(

                        searchText,

                        districtId,

                        placeId,

                        "",

                        page,

                        limit

                    );

            }
            else {

                response =
                    await getTemples(

                        page,

                        limit

                    );

            }

            setTemples(

                response.data.data ||

                []

            );

            if (

                response.data.pagination

            ) {

                setTotalPages(

                    response.data.pagination.totalPages

                );

            }

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to load temples."

            );

        }
        finally {

            setLoading(false);

        }

    };


    // ===============================
    // DISTRICT CHANGE
    // ===============================

    const handleDistrictChange =

        async (e) => {

            const id =
                e.target.value;

            setDistrictId(id);

            setPlaceId("");

            setPage(1);

            if (id) {

                await loadPlaces(id);

            }
            else {

                setPlaces([]);

            }

        };


    // ===============================
    // SEARCH CHANGE
    // ===============================

    const handleSearchChange =

        (e) => {

            setSearchText(

                e.target.value

            );

            setPage(1);

        };


    // ===============================
    // PLACE CHANGE
    // ===============================

    const handlePlaceChange =

        (e) => {

            setPlaceId(

                e.target.value

            );

            setPage(1);

        };


    // ===============================
    // PAGE CHANGE
    // ===============================

    const handlePageChange =

        (pageNumber) => {

            setPage(pageNumber);

        };
            // =====================================
    // JSX
    // =====================================

    return (

        <Card className="shadow">

            <Card.Header className="bg-primary text-white">

                <h4 className="mb-0">

                    Temple Details

                </h4>

            </Card.Header>

            <Card.Body>

                {/* ===========================
                    SEARCH FILTERS
                ============================ */}

                <Row className="mb-3">

                    <Col md={4}>

                        <Form.Group>

                            <Form.Label>

                                Temple Name

                            </Form.Label>

                            <Form.Control

                                type="text"

                                placeholder="Search Temple..."

                                value={searchText}

                                onChange={handleSearchChange}

                            />

                        </Form.Group>

                    </Col>

                    <Col md={4}>

                        <Form.Group>

                            <Form.Label>

                                District

                            </Form.Label>

                            <Form.Select

                                value={districtId}

                                onChange={handleDistrictChange}

                            >

                                <option value="">

                                    All Districts

                                </option>

                                {

                                    districts.map((district) => (

                                        <option

                                            key={district.district_id}

                                            value={district.district_id}

                                        >

                                            {

                                                district.district_name

                                            }

                                        </option>

                                    ))

                                }

                            </Form.Select>

                        </Form.Group>

                    </Col>

                    <Col md={4}>

                        <Form.Group>

                            <Form.Label>

                                Place

                            </Form.Label>

                            <Form.Select

                                value={placeId}

                                onChange={handlePlaceChange}

                            >

                                <option value="">

                                    All Places

                                </option>

                                {

                                    places.map((place) => (

                                        <option

                                            key={place.place_id}

                                            value={place.place_id}

                                        >

                                            {

                                                place.place_name

                                            }

                                        </option>

                                    ))

                                }

                            </Form.Select>

                        </Form.Group>

                    </Col>

                </Row>


                {/* ===========================
                    TABLE
                ============================ */}

                <div className="table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-dark">

                            <tr>
                                <th width="60">
                                     S.No
                                </th>
                                <th width="90">

                                    Image

                                </th>

                                <th>

                                    District

                                </th>

                                <th>

                                    Place

                                </th>

                                <th>

                                    Temple Name

                                </th>

                                <th>

                                    Tamil Name

                                </th>

                                <th width="170">

                                    Action

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                loading

                                ?

                                (

                                    <tr>

                                        <td

                                            colSpan="/"

                                            className="text-center"

                                        >

                                            Loading...

                                        </td>

                                    </tr>

                                )

                                :

                                temples.length === 0

                                ?

                                (

                                    <tr>

                                        <td

                                            colSpan="/"

                                            className="text-center"

                                        >

                                            No temples found.

                                        </td>

                                    </tr>

                                )

                                :

                                (

                                    temples.map((temple, index) => (

                                        <tr

                                            key={temple.temple_id}

                                        >
                                        <td>

                                            {(page - 1) * limit + index + 1}

                                        </td>
                                            {/* Image */}

                                            <td>

                                                {

                                                    temple.temple_image

                                                    ?

                                                    (

                                                        <img

                                                            src={`http://localhost:5000/uploads/${temple.temple_image}`}

                                                            alt={temple.temple_name}

                                                            width="70"

                                                            height="70"

                                                            className="img-thumbnail"

                                                        />

                                                    )

                                                    :

                                                    "No Image"

                                                }

                                            </td>


                                            {/* District */}

                                            <td>

                                                {

                                                    temple.district?.district_name ||

                                                    temple.District?.district_name ||

                                                    "-"

                                                }

                                            </td>


                                            {/* Place */}

                                            <td>

                                                {

                                                    temple.place?.place_name ||

                                                    temple.Place?.place_name ||

                                                    "-"

                                                }

                                            </td>


                                            {/* Temple Name */}

                                            <td>

                                                {

                                                    temple.temple_name

                                                }

                                            </td>


                                            {/* Tamil Name */}

                                            <td>

                                                {

                                                    temple.temple_name_ta

                                                }

                                            </td>


                                            {/* Action */}

                                            <td>
                                                 <Button

        variant="outline-info"

        size="sm"

        className="me-2"

        title="View"

        onClick={() =>

            navigate(

                `/admin/temple/view/${temple.temple_id}`

            )

        }

    >

        <i className="bi bi-eye-fill"></i>

    </Button>

    {

        temple.youtube_url &&

        <Button

            variant="outline-danger"

            size="sm"

            title="YouTube"

            onClick={() =>

                window.open(

                    temple.youtube_url,

                    "_blank"

                )

            }

        >

            <i className="bi bi-youtube"></i>

        </Button>

    }

                                            </td>

                                        </tr>

                                    ))

                                )

                            }

                        </tbody>

                    </table>

                </div>
                {/* =====================================
                    PAGINATION
                ====================================== */}

                <div className="d-flex justify-content-between align-items-center mt-3">

                    <div>

                        <small className="text-muted">

                            Total Pages : {totalPages}

                        </small>

                    </div>

                    <PaginationComponent

                        currentPage={page}

                        totalPages={totalPages}

                        onPageChange={handlePageChange}

                    />

                </div>

            </Card.Body>

        </Card>

    );

}

export default TempleDetails;