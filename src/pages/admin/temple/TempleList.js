import React, {
    useEffect,
    useState
} from "react";

import {
    Card,
    Row,
    Col,
    Form,
    Button,
    Table,
    Spinner,
    Badge,
    Image
} from "react-bootstrap";

import {
    Link
} from "react-router-dom";

import {

    getTemples,

    deleteTemple,

    searchTemples

} from "../../../services/templeService";

import {

    getDistricts

} from "../../../services/districtService";

import {

    getPlaces

} from "../../../services/placeService";

import PaginationComponent
    from "../../../components/Pagination";


function TempleList() {

    const [loading, setLoading] =
        useState(false);

    const [temples, setTemples] =
        useState([]);

    const [districts, setDistricts] =
        useState([]);

    const [places, setPlaces] =
        useState([]);

    const [currentPage, setCurrentPage] =
        useState(1);

    const [totalPages, setTotalPages] =
        useState(1);

    const [search, setSearch] =
        useState({

            temple_name: "",

            district_id: "",

            place_id: "",

            status: ""

        });



    // =====================================
    // LOAD INITIAL DATA
    // =====================================

    useEffect(() => {

        loadTemples(1);

        loadDistricts();

        loadPlaces();

    }, []);



    // =====================================
    // LOAD TEMPLES
    // =====================================

    const loadTemples = async (

        page = 1

    ) => {

        try {

            setLoading(true);

            const response =
                await getTemples(

                    page,

                    10

                );

            setTemples(

                response.data.data

            );

            setCurrentPage(

                response.data.pagination.currentPage

            );

            setTotalPages(

                response.data.pagination.totalPages

            );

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
    // SEARCH TEMPLES
    // =====================================

    const handleSearch = async () => {

        try {

            setLoading(true);

            const response =
                await searchTemples(

                    search.temple_name,

                    search.district_id,

                    search.place_id,

                    search.status

                );

            setTemples(

                response.data.data

            );

            setCurrentPage(1);

            setTotalPages(1);

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to search temples."

            );

        }
        finally {

            setLoading(false);

        }

    };



    // =====================================
    // RESET SEARCH
    // =====================================

    const handleReset = () => {

        setSearch({

            temple_name: "",

            district_id: "",

            place_id: "",

            status: ""

        });

        loadPlaces();

        loadTemples(1);

    };



    // =====================================
    // DELETE TEMPLE
    // =====================================

    const handleDelete = async (

        id

    ) => {

        if (

            !window.confirm(

                "Are you sure you want to delete this temple?"

            )

        ) {

            return;

        }

        try {

            await deleteTemple(

                id

            );

            alert(

                "Temple deleted successfully."

            );

            loadTemples(

                currentPage

            );

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to delete temple."

            );

        }

    };



    // =====================================
    // DISTRICT CHANGE
    // =====================================

    const handleDistrictChange = async (

        e

    ) => {

        const districtId =
            e.target.value;

        setSearch({

            ...search,

            district_id: districtId,

            place_id: ""

        });

        if (

            districtId

        ) {

            await loadPlaces(

                districtId

            );

        }
        else {

            loadPlaces();

        }

    };



    // =====================================
    // PAGINATION
    // =====================================

    const handlePageChange = (

        page

    ) => {

        loadTemples(

            page

        );

    };
        return (

        <Card className="shadow">

            <Card.Header className="bg-success text-white">

                <Row className="align-items-center">

                    <Col>

                        <h4 className="mb-0">

                            Temple Master

                        </h4>

                    </Col>

                    <Col className="text-end">

                        <Link
                            to="/admin/temple/add"
                        >

                            <Button
                                variant="light"
                            >

                                + Add Temple

                            </Button>

                        </Link>

                    </Col>

                </Row>

            </Card.Header>

            <Card.Body>

                {/* ===========================
                    Search Toolbar
                =========================== */}

                <Row className="mb-4">

                    {/* Temple Name */}

                    <Col md={3}>

                        <Form.Group>

                            <Form.Label>

                                Temple Name

                            </Form.Label>

                            <Form.Control

                                type="text"

                                placeholder="Search Temple"

                                value={search.temple_name}

                                onChange={(e) =>

                                    setSearch({

                                        ...search,

                                        temple_name:
                                            e.target.value

                                    })

                                }

                            />

                        </Form.Group>

                    </Col>



                    {/* District */}

                    <Col md={2}>

                        <Form.Group>

                            <Form.Label>

                                District

                            </Form.Label>

                            <Form.Select

                                value={search.district_id}

                                onChange={handleDistrictChange}

                            >

                                <option value="">

                                    All Districts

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

                    <Col md={2}>

                        <Form.Group>

                            <Form.Label>

                                Place

                            </Form.Label>

                            <Form.Select

                                value={search.place_id}

                                onChange={(e) =>

                                    setSearch({

                                        ...search,

                                        place_id:
                                            e.target.value

                                    })

                                }

                            >

                                <option value="">

                                    All Places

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



                    {/* Status */}

                    <Col md={2}>

                        <Form.Group>

                            <Form.Label>

                                Status

                            </Form.Label>

                            <Form.Select

                                value={search.status}

                                onChange={(e) =>

                                    setSearch({

                                        ...search,

                                        status:
                                            e.target.value

                                    })

                                }

                            >

                                <option value="">

                                    All

                                </option>

                                <option value="true">

                                    Active

                                </option>

                                <option value="false">

                                    Inactive

                                </option>

                            </Form.Select>

                        </Form.Group>

                    </Col>



                    {/* Buttons */}

                    <Col
                        md={3}
                        className="d-flex align-items-end"
                    >

                        <Button

                            variant="primary"

                            onClick={handleSearch}

                            className="me-2"

                        >

                            Search

                        </Button>

                        <Button

                            variant="secondary"

                            onClick={handleReset}

                        >

                            Reset

                        </Button>

                    </Col>

                </Row>



                {/* ===========================
                    Table
                =========================== */}

                <div className="table-responsive">

                    <Table

                        bordered

                        hover

                        striped

                    >

                        <thead className="table-dark">

                            <tr>

                                <th>#</th>

                                <th>Image</th>

                                <th>District</th>

                                <th>Place</th>

                                <th>Temple Name</th>

                                <th>Tamil Name</th>

                                <th>Display Order</th>

                                <th>Status</th>

                                <th width="180">

                                    Actions

                                </th>

                            </tr>

                        </thead>

                        <tbody>
                                                    {
                                loading ? (

                                    <tr>

                                        <td
                                            colSpan="9"
                                            className="text-center py-5"
                                        >

                                            <Spinner
                                                animation="border"
                                                variant="success"
                                            />

                                            <div className="mt-2">

                                                Loading temples...

                                            </div>

                                        </td>

                                    </tr>

                                ) : temples.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="9"
                                            className="text-center text-danger"
                                        >

                                            No temple records found.

                                        </td>

                                    </tr>

                                ) : (

                                    temples.map(

                                        (

                                            temple,

                                            index

                                        ) => (

                                            <tr
                                                key={temple.temple_id}
                                            >

                                                {/* Serial No */}

                                                <td>

                                                    {

                                                        (

                                                            currentPage - 1

                                                        ) * 10 +

                                                        index +

                                                        1

                                                    }

                                                </td>



                                                {/* Image */}

                                                <td>

                                                    {

                                                        temple.temple_image ? (

                                                            <Image

                                                                src={`http://localhost:5000/uploads/${temple.temple_image}`}

                                                                thumbnail

                                                                style={{

                                                                    width: "70px",

                                                                    height: "70px",

                                                                    objectFit: "cover"

                                                                }}

                                                            />

                                                        ) : (

                                                            <span className="text-muted">

                                                                No Image

                                                            </span>

                                                        )

                                                    }

                                                </td>



                                                {/* District */}

                                                <td>

                                                    {

                                                      temple.district?.district_name
                                                        ||
                                                      temple.district_name_ta

                                                    }

                                                </td>



                                                {/* Place */}

                                                <td>

                                                    {

                                                       temple.place?.place_name
                                                         ||
                                                       temple.place_name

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



                                                {/* Display Order */}

                                                <td
                                                    className="text-center"
                                                >

                                                    {

                                                        temple.display_order

                                                    }

                                                </td>



                                                {/* Status */}

                                                <td>

                                                    {

                                                        temple.status ? (

                                                            <Badge
                                                                bg="success"
                                                            >

                                                                Active

                                                            </Badge>

                                                        ) : (

                                                            <Badge
                                                                bg="danger"
                                                            >

                                                                Inactive

                                                            </Badge>

                                                        )

                                                    }

                                                </td>



                                                {/* Actions */}

                                                <td>

                                                    <Link

                                                        to={`/admin/temple/view/${temple.temple_id}`}

                                                        className="btn btn-info btn-sm me-1"

                                                    >

                                                        View

                                                    </Link>



                                                    <Link

                                                        to={`/admin/temple/edit/${temple.temple_id}`}

                                                        className="btn btn-warning btn-sm me-1"

                                                    >

                                                        Edit

                                                    </Link>



                                                    <Button

                                                        size="sm"

                                                        variant="danger"

                                                        onClick={() =>

                                                            handleDelete(

                                                                temple.temple_id

                                                            )

                                                        }

                                                    >

                                                        Delete

                                                    </Button>

                                                </td>

                                            </tr>

                                        )

                                    )

                                )

                            }
                                                    </tbody>

                    </Table>

                </div>



                {/* ===========================
                    Pagination
                =========================== */}

                <div className="d-flex justify-content-center mt-3">

                    <PaginationComponent

                        currentPage={currentPage}

                        totalPages={totalPages}

                        onPageChange={handlePageChange}

                    />

                </div>

            </Card.Body>

        </Card>

    );

}

export default TempleList;