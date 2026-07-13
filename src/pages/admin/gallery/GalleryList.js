// src/pages/admin/gallery/GalleryList.js

import React,
{
    useEffect,
    useState
}
from "react";

import
{
    Card,
    Button,
    Table,
    Row,
    Col,
    Form,
    Spinner,
    Badge,
    Image
}
from "react-bootstrap";

import
{
    Link
}
from "react-router-dom";

import
{
    getGalleries,
    deleteGallery,
    searchGallery
}
from "../../../services/galleryService";

import { getTemples} from "../../../services/templeService";

import PaginationComponent from "../../../components/Pagination";

function GalleryList() {

    const
        [galleries,
            setGalleries] =
        useState([]);

    const
        [temples,
            setTemples] =
        useState([]);

    const
        [loading,
            setLoading] =
        useState(false);

    const
        [currentPage,
            setCurrentPage] =
        useState(1);

    const
        [totalPages,
            setTotalPages] =
        useState(1);

    const
        [search,
            setSearch] =
        useState({

            temple_id: "",

            image_title: "",

            status: ""

        });



    // =====================================
    // LOAD DATA
    // =====================================

    useEffect(() => {

        loadTemples();

        loadGalleries(
            1
        );

    }, []);




    // =====================================
    // LOAD GALLERIES
    // =====================================

    const loadGalleries = async (

        page = 1

    ) => {

        try {

            setLoading(true);

            const response =
                await getGalleries(

                    page,

                    10

                );

            setGalleries(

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

                "Unable to load gallery images."

            );

        }
        finally {

            setLoading(false);

        }

    };




    // =====================================
    // LOAD TEMPLES
    // =====================================

    const loadTemples = async () => {

        try {

            const response =
                await getTemples(

                    1,

                    1000

                );

            setTemples(

                response.data.data ||

                response.data

            );

        }
        catch (error) {

            console.log(error);

        }

    };
        // =====================================
    // HANDLE SEARCH
    // =====================================

    const handleSearch = async () => {

        try {

            setLoading(true);

            const response =
                await searchGallery(

                    search.temple_id,

                    search.image_title,

                    search.status

                );

            setGalleries(

                response.data.data || []

            );

            setCurrentPage(1);

            setTotalPages(1);

        }
        catch (error) {

            console.log(error);

            alert(

                "Unable to search gallery."

            );

        }
        finally {

            setLoading(false);

        }

    };



    // =====================================
    // HANDLE RESET
    // =====================================

    const handleReset = () => {

        setSearch({

            temple_id: "",

            image_title: "",

            status: ""

        });

        loadGalleries(1);

    };



    // =====================================
    // HANDLE DELETE
    // =====================================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(

                "Are you sure you want to delete this gallery image?"

            );

        if (!confirmDelete) {

            return;

        }

        try {

            const response =
                await deleteGallery(id);

            alert(

                response.data.message ||

                "Gallery image deleted successfully."

            );

            loadGalleries(currentPage);

        }
        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Unable to delete gallery."

            );

        }

    };



    // =====================================
    // HANDLE TEMPLE CHANGE
    // =====================================

    const handleTempleChange = (e) => {

        setSearch({

            ...search,

            temple_id: e.target.value

        });

    };



    // =====================================
    // HANDLE PAGE CHANGE
    // =====================================

    const handlePageChange = (

        page

    ) => {

        loadGalleries(page);

    };
        return (

        <Card
            className="shadow"
        >

            <Card.Header
                className="bg-primary text-white d-flex justify-content-between align-items-center"
            >

                <h4 className="mb-0">

                    Gallery Master

                </h4>

                <Button
                    as={Link}
                    to="/admin/gallery/add"
                    variant="light"
                >

                    + Add Gallery

                </Button>

            </Card.Header>

            <Card.Body>

                {/* ===========================
                    SEARCH TOOLBAR
                =========================== */}

                <Row
                    className="mb-4"
                >

                    {/* Image Title */}

                    <Col
                        md={4}
                    >

                        <Form.Control

                            type="text"

                            placeholder="Search Image Title"

                            value={search.image_title}

                            onChange={(e) =>
                                setSearch({

                                    ...search,

                                    image_title:
                                        e.target.value

                                })
                            }

                        />

                    </Col>



                    {/* Temple */}

                    <Col
                        md={3}
                    >

                        <Form.Select

                            value={search.temple_id}

                            onChange={
                                handleTempleChange
                            }

                        >

                            <option value="">

                                All Temples

                            </option>

                            {

                                temples.map(

                                    (temple) => (

                                        <option

                                            key={
                                                temple.temple_id
                                            }

                                            value={
                                                temple.temple_id
                                            }

                                        >

                                            {

                                                temple.temple_name

                                            }

                                        </option>

                                    )

                                )

                            }

                        </Form.Select>

                    </Col>



                    {/* Status */}

                    <Col
                        md={2}
                    >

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

                                All Status

                            </option>

                            <option value="true">

                                Active

                            </option>

                            <option value="false">

                                Inactive

                            </option>

                        </Form.Select>

                    </Col>



                    {/* Buttons */}

                    <Col
                        md={3}
                        className="d-flex gap-2"
                    >

                        <Button

                            variant="primary"

                            onClick={
                                handleSearch
                            }

                        >

                            Search

                        </Button>

                        <Button

                            variant="secondary"

                            onClick={
                                handleReset
                            }

                        >

                            Reset

                        </Button>

                    </Col>

                </Row>



                {/* ===========================
                    GALLERY TABLE
                =========================== */}

                <div
                    className="table-responsive"
                >

                    <Table

                        striped

                        bordered

                        hover

                        className="align-middle"

                    >

                        <thead
                            className="table-dark"
                        >

                            <tr>

                                <th
                                    style={{
                                        width: "70px"
                                    }}
                                >

                                    #

                                </th>

                                <th
                                    style={{
                                        width: "110px"
                                    }}
                                >

                                    Image

                                </th>

                                <th>

                                    Temple

                                </th>

                                <th>

                                    Image Title

                                </th>

                                <th>

                                    Tamil Title

                                </th>

                                <th>

                                    Display Order

                                </th>

                                <th>

                                    Status

                                </th>

                                <th
                                    className="text-center"
                                    style={{
                                        width: "180px"
                                    }}
                                >

                                    Action

                                </th>

                            </tr>

                        </thead>

                        <tbody>
                                                {
                            loading ? (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center py-5"
                                    >

                                        <Spinner
                                            animation="border"
                                            variant="primary"
                                        />

                                    </td>

                                </tr>

                            ) : galleries.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center text-muted"
                                    >

                                        No gallery images found.

                                    </td>

                                </tr>

                            ) : (

                                galleries.map(

                                    (
                                        gallery,
                                        index
                                    ) => (

                                        <tr
                                            key={
                                                gallery.gallery_id
                                            }
                                        >

                                            {/* S.No */}

                                            <td>

                                                {

                                                    (
                                                        (
                                                            currentPage - 1
                                                        ) * 10
                                                    ) +

                                                    index +

                                                    1

                                                }

                                            </td>



                                            {/* Image */}

                                            <td
                                                className="text-center"
                                            >

                                                {

                                                    gallery.image_path ? (

                                                        <Image

                                                            src={`http://localhost:5000/uploads/gallery/${gallery.image_path}`}

                                                            thumbnail

                                                            style={{

                                                                width: "70px",

                                                                height: "70px",

                                                                objectFit: "cover"

                                                            }}

                                                        />

                                                    ) : (

                                                        <span
                                                            className="text-muted"
                                                        >

                                                            No Image

                                                        </span>

                                                    )

                                                }

                                            </td>



                                            {/* Temple */}

                                            <td>

                                                {

                                                    gallery.Temple

                                                        ?.temple_name ||

                                                    "-"

                                                }

                                            </td>



                                            {/* Image Title */}

                                            <td>

                                                {

                                                    gallery.image_title

                                                }

                                            </td>



                                            {/* Tamil Title */}

                                            <td>

                                                {

                                                    gallery.image_title_ta ||

                                                    "-"

                                                }

                                            </td>



                                            {/* Display Order */}

                                            <td
                                                className="text-center"
                                            >

                                                {

                                                    gallery.display_order

                                                }

                                            </td>



                                            {/* Status */}

                                            <td
                                                className="text-center"
                                            >

                                                <Badge

                                                    bg={

                                                        gallery.status

                                                            ? "success"

                                                            : "danger"

                                                    }

                                                >

                                                    {

                                                        gallery.status

                                                            ? "Active"

                                                            : "Inactive"

                                                    }

                                                </Badge>

                                            </td>



                                            {/* Action */}

                                            <td
                                                className="text-center"
                                            >

                                                <Button

                                                    as={Link}

                                                    to={`/admin/gallery/view/${gallery.gallery_id}`}

                                                    variant="info"

                                                    size="sm"

                                                    className="me-2"

                                                >

                                                    View

                                                </Button>



                                                <Button

                                                    as={Link}

                                                    to={`/admin/gallery/edit/${gallery.gallery_id}`}

                                                    variant="warning"

                                                    size="sm"

                                                    className="me-2"

                                                >

                                                    Edit

                                                </Button>



                                                <Button

                                                    variant="danger"

                                                    size="sm"

                                                    onClick={() =>

                                                        handleDelete(

                                                            gallery.gallery_id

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
                    PAGINATION
                =========================== */}

                {
                    !loading &&

                    totalPages > 1 && (

                        <div
                            className="d-flex justify-content-center mt-4"
                        >

                            <PaginationComponent

                                currentPage={currentPage}

                                totalPages={totalPages}

                                onPageChange={handlePageChange}

                            />

                        </div>

                    )

                }

            </Card.Body>

        </Card>

    );

}

export default GalleryList;