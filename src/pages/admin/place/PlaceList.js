import React, {
    useEffect,
    useState
} from "react";

import {
    Card,
    Table,
    Button,
    Row,
    Col,
    Form,
    Spinner
} from "react-bootstrap";

import {
    Link
} from "react-router-dom";

import {

    getPlaces,

    searchPlaces,

    deletePlace

} from "../../../services/placeService";

import {

    getDistricts

} from "../../../services/districtService";

import PaginationComponent from "../../../components/Pagination";


function PlaceList() {

    const [places, setPlaces] =
        useState([]);

    const [districts, setDistricts] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [searchName, setSearchName] =
        useState("");

    const [districtId, setDistrictId] =
        useState("");

    const [currentPage, setCurrentPage] =
        useState(1);

    const [pageSize] =
        useState(10);

    const [totalPages, setTotalPages] =
        useState(1);



    // =====================================
    // LOAD DATA
    // =====================================

    useEffect(() => {

        loadPlaces();

        loadDistricts();

    }, [currentPage]);



    // =====================================
    // LOAD PLACES
    // =====================================

    const loadPlaces = async () => {

        try {

            setLoading(true);

            const response =
                await getPlaces(

                    currentPage,

                    pageSize

                );

            setPlaces(

                response.data.data

            );

            setTotalPages(

                response.data.pagination.totalPages

            );

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to load places."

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

            const districtList =

                response.data.data ||

                response.data;

            setDistricts(

                districtList

            );

        }
        catch (error) {

            console.log(error);

        }

    };
        // =====================================
    // SEARCH PLACE
    // =====================================

    const handleSearch = async () => {

        try {

            setLoading(true);

            const response =
                await searchPlaces(

                    searchName,

                    districtId

                );

            setPlaces(

                response.data.data
            );

            setTotalPages(1);

            setCurrentPage(1);

        }
        catch (error) {

            console.log(error);

            alert(
                "Unable to search places."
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

        setSearchName("");

        setDistrictId("");

        setCurrentPage(1);

        loadPlaces();

    };



    // =====================================
    // DELETE PLACE
    // =====================================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this place?"
            );

        if (!confirmDelete) {

            return;

        }

        try {

            await deletePlace(id);

            alert(
                "Place deleted successfully."
            );

            loadPlaces();

        }
        catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||

                "Unable to delete place."
            );

        }

    };



    // =====================================
    // PAGINATION
    // =====================================

    const handlePageChange = (

        page

    ) => {

        setCurrentPage(

            page

        );

    };
    
        return (

        <Card className="shadow">

            <Card.Header
                className="bg-success text-white"
            >

                <Row className="align-items-center">

                    <Col>

                        <h4 className="mb-0">

                            Place Master

                        </h4>

                    </Col>

                    <Col
                        className="text-end"
                    >

                        <Button
                            as={Link}
                            to="/admin/place/add"
                            variant="light"
                        >

                            + Add Place

                        </Button>

                    </Col>

                </Row>

            </Card.Header>

            <Card.Body>

                {/* ===========================
                    Search Section
                =========================== */}

                <Row className="mb-3">

                    <Col md={4}>

                        <Form.Control

                            type="text"

                            placeholder="Search Place Name"

                            value={searchName}

                            onChange={(e) =>
                                setSearchName(
                                    e.target.value
                                )
                            }

                        />

                    </Col>

                    <Col md={3}>

                        <Form.Select

                            value={districtId}

                            onChange={(e) =>
                                setDistrictId(
                                    e.target.value
                                )
                            }

                        >

                            <option value="">

                                All Districts

                            </option>

                            {

                                districts.map(

                                    (district) => (

                                        <option

                                            key={
                                                district.district_id
                                            }

                                            value={
                                                district.district_id
                                            }

                                        >

                                            {

                                                district.district_name

                                            }

                                        </option>

                                    )

                                )

                            }

                        </Form.Select>

                    </Col>

                    <Col md={5}>

                        <Button

                            variant="primary"

                            onClick={handleSearch}

                        >

                            Search

                        </Button>

                        <Button

                            variant="secondary"

                            className="ms-2"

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

                        striped

                        bordered

                        hover

                        className="align-middle"

                    >

                        <thead
                            className="table-success"
                        >

                            <tr>

                                <th>

                                    #

                                </th>

                                <th>

                                    District

                                </th>

                                <th>

                                    Place Name

                                </th>

                                <th>

                                    Tamil Name

                                </th>

                                <th>

                                    Code

                                </th>

                                <th>

                                    Pincode

                                </th>

                                <th>

                                    Display Order

                                </th>

                                <th>

                                    Status

                                </th>

                                <th
                                    className="text-center"
                                >

                                    Action

                                </th>

                            </tr>

                        </thead>

                        <tbody>
                                                {

                            loading ?

                                (

                                    <tr>

                                        <td
                                            colSpan="9"
                                            className="text-center"
                                        >

                                            <Spinner
                                                animation="border"
                                                variant="success"
                                            />

                                            <div className="mt-2">

                                                Loading Places...

                                            </div>

                                        </td>

                                    </tr>

                                )

                                :

                                places.length === 0 ?

                                    (

                                        <tr>

                                            <td
                                                colSpan="9"
                                                className="text-center text-danger"
                                            >

                                                No places found.

                                            </td>

                                        </tr>

                                    )

                                    :

                                    (

                                        places.map(

                                            (

                                                place,

                                                index

                                            ) => (

                                                <tr
                                                    key={
                                                        place.place_id
                                                    }
                                                >

                                                    <td>

                                                        {

                                                            (currentPage - 1)

                                                            * pageSize

                                                            +

                                                            index

                                                            +

                                                            1

                                                        }

                                                    </td>

                                                    <td>

                                                        {

                                                            place.District
                                                                ?.district_name

                                                        }

                                                    </td>

                                                    <td>

                                                        {

                                                            place.place_name

                                                        }

                                                    </td>

                                                    <td>

                                                        {

                                                            place.place_name_ta

                                                        }

                                                    </td>

                                                    <td>

                                                        {

                                                            place.place_code

                                                        }

                                                    </td>

                                                    <td>

                                                        {

                                                            place.pincode

                                                        }

                                                    </td>

                                                    <td>

                                                        {

                                                            place.display_order

                                                        }

                                                    </td>

                                                    <td>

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

                                                    </td>

                                                    <td
                                                        className="text-center"
                                                    >

                                                        <Button

                                                            as={Link}

                                                            to={`/admin/place/view/${place.place_id}`}

                                                            variant="info"

                                                            size="sm"

                                                            className="me-1"

                                                        >

                                                            View

                                                        </Button>

                                                        <Button

                                                            as={Link}

                                                            to={`/admin/place/edit/${place.place_id}`}

                                                            variant="warning"

                                                            size="sm"

                                                            className="me-1"

                                                        >

                                                            Edit

                                                        </Button>

                                                        <Button

                                                            variant="danger"

                                                            size="sm"

                                                            onClick={() =>

                                                                handleDelete(

                                                                    place.place_id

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



                <PaginationComponent

                    currentPage={

                        currentPage

                    }

                    totalPages={

                        totalPages

                    }

                    onPageChange={

                        handlePageChange

                    }

                />

            </Card.Body>

        </Card>

    );

}

export default PlaceList;