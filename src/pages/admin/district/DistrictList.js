import React, { useEffect, useState } from "react";
import {
    Card,
    Table,
    Button,
    Row,
    Col,
    Form,
    Spinner,
    InputGroup
} from "react-bootstrap";
import { Link } from "react-router-dom";

import {
    getDistricts,
    searchDistricts,
    deleteDistrict
} from "../../../services/districtService";

import CustomPagination from "../../../components/Pagination";

function DistrictList() {

    const [districts, setDistricts] = useState([]);

    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");

    const [currentPage, setCurrentPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const [totalRecords, setTotalRecords] = useState(0);

    const limit = 10;

    // ===============================
    // Load Districts
    // ===============================

    const loadDistricts = async (page = 1) => {

        try {

            setLoading(true);

            const response =
                await getDistricts(page, limit);

            setDistricts(response.data.data);

            if (response.data.pagination) {

                setCurrentPage(
                    response.data.pagination.currentPage
                );

                setTotalPages(
                    response.data.pagination.totalPages
                );

                setTotalRecords(
                    response.data.pagination.totalRecords
                );

            }

        }
        catch (error) {

            console.log(error);

            alert("Unable to load districts.");

        }
        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadDistricts(currentPage);

    }, [currentPage]);

    // ===============================
    // Search
    // ===============================

    const handleSearch = async () => {

        try {

            if (search.trim() === "") {

                loadDistricts(1);

                return;

            }

            setLoading(true);

            const response =
                await searchDistricts(search);

            setDistricts(response.data.data);

            setTotalPages(1);

            setCurrentPage(1);

            setTotalRecords(response.data.data.length);

        }
        catch (error) {

            console.log(error);

            alert("Search failed.");

        }
        finally {

            setLoading(false);

        }

    };

    // ===============================
    // Delete
    // ===============================

    const handleDelete = async (districtId) => {

        if (!window.confirm("Delete this district?")) {

            return;

        }

        try {

            await deleteDistrict(districtId);

            alert("District deleted successfully.");

            loadDistricts(currentPage);

        }
        catch (error) {

            console.log(error);

            alert("Delete failed.");

        }

    };

    return (

        <Card className="shadow">

            <Card.Header className="bg-success text-white">

                <Row>

                    <Col>

                        <h4 className="mb-0">

                            District Master

                        </h4>

                    </Col>

                    <Col className="text-end">

                        <Button
                            as={Link}
                            to="/admin/district/add"
                            variant="light"
                        >
                            + Add District
                        </Button>

                    </Col>

                </Row>

            </Card.Header>

            <Card.Body>

                <Row className="mb-3">

                    <Col md={5}>

                        <InputGroup>

                            <Form.Control

                                placeholder="Search District"

                                value={search}

                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }

                            />

                            <Button
                                variant="primary"
                                onClick={handleSearch}
                            >
                                Search
                            </Button>

                        </InputGroup>

                    </Col>

                </Row>

                {

                    loading

                        ?

                        <div className="text-center">

                            <Spinner animation="border" />

                        </div>

                        :

                        <>

                            <Table
                                bordered
                                hover
                                striped
                                responsive
                            >

                                <thead className="table-success">

                                    <tr>

                                        <th>No</th>

                                        <th>District Name</th>

                                        <th>Tamil Name</th>

                                        <th>Code</th>

                                        <th>Display Order</th>

                                        <th>Status</th>

                                        <th width="220">

                                            Action

                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {

                                        districts.length > 0

                                            ?

                                            districts.map((district, index) => (

                                                <tr
                                                    key={district.district_id}
                                                >

                                                    <td>

                                                        {

                                                            ((currentPage - 1) * limit)

                                                            + index + 1

                                                        }

                                                    </td>

                                                    <td>

                                                        {district.district_name}

                                                    </td>

                                                    <td>

                                                        {district.district_name_ta}

                                                    </td>

                                                    <td>

                                                        {district.district_code}

                                                    </td>

                                                    <td>

                                                        {district.display_order}

                                                    </td>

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

                                                    <td>

                                                        <Button

                                                            as={Link}

                                                            to={`/admin/district/view/${district.district_id}`}

                                                            size="sm"

                                                            variant="info"

                                                            className="me-2"

                                                        >

                                                            View

                                                        </Button>

                                                        <Button

                                                            as={Link}

                                                            to={`/admin/district/edit/${district.district_id}`}

                                                            size="sm"

                                                            variant="warning"

                                                            className="me-2"

                                                        >

                                                            Edit

                                                        </Button>

                                                        <Button

                                                            variant="danger"

                                                            size="sm"

                                                            onClick={() =>
                                                                handleDelete(
                                                                    district.district_id
                                                                )
                                                            }

                                                        >

                                                            Delete

                                                        </Button>

                                                    </td>

                                                </tr>

                                            ))

                                            :

                                            <tr>

                                                <td
                                                    colSpan="7"
                                                    className="text-center"
                                                >

                                                    No District Found

                                                </td>

                                            </tr>

                                    }

                                </tbody>

                            </Table>

                            <Row className="mt-3">

                                <Col md={6}>

                                    <strong>

                                        Total Records :

                                        {" "}

                                        {totalRecords}

                                    </strong>

                                </Col>

                                <Col md={6}>

                                    <CustomPagination

                                        currentPage={currentPage}

                                        totalPages={totalPages}

                                        onPageChange={setCurrentPage}

                                    />

                                </Col>

                            </Row>

                        </>

                }

            </Card.Body>

        </Card>

    );

}

export default DistrictList;