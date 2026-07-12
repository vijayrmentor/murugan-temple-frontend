// src/components/SearchBox.js

import React from "react";
import {
    Form,
    Row,
    Col,
    Button
} from "react-bootstrap";

function SearchBox({

    keyword,
    setKeyword,

    districts,
    districtId,
    setDistrictId,

    places,
    placeId,
    setPlaceId,

    onSearch

}) {

    return (

        <div className="mb-4">

            <Row>

                {/* Temple Search */}
                <Col md={4}>

                    <Form.Group>

                        <Form.Label>
                            Temple Search
                        </Form.Label>

                        <Form.Control
                            type="text"
                            placeholder="Search Temple..."
                            value={keyword}
                            onChange={(e) =>
                                setKeyword(
                                    e.target.value
                                )
                            }
                        />

                    </Form.Group>

                </Col>


                {/* District */}
                <Col md={3}>

                    <Form.Group>

                        <Form.Label>
                            District
                        </Form.Label>

                        <Form.Select
                            value={districtId}
                            onChange={(e) =>
                                setDistrictId(
                                    e.target.value
                                )
                            }
                        >

                            <option value="">
                                Select District
                            </option>

                            {
                                districts.map(
                                    district => (

                                        <option
                                            key={
                                                district.district_id
                                            }
                                            value={
                                                district.district_id
                                            }
                                        >
                                            {
                                                district.district_name_ta
                                            }
                                        </option>

                                    )
                                )
                            }

                        </Form.Select>

                    </Form.Group>

                </Col>


                {/* Place */}
                <Col md={3}>

                    <Form.Group>

                        <Form.Label>
                            Place
                        </Form.Label>

                        <Form.Select
                            value={placeId}
                            onChange={(e) =>
                                setPlaceId(
                                    e.target.value
                                )
                            }
                        >

                            <option value="">
                                Select Place
                            </option>

                            {
                                places.map(
                                    place => (

                                        <option
                                            key={
                                                place.place_id
                                            }
                                            value={
                                                place.place_id
                                            }
                                        >
                                            {
                                                place.place_name_ta
                                            }
                                        </option>

                                    )
                                )
                            }

                        </Form.Select>

                    </Form.Group>

                </Col>


                {/* Search Button */}
                <Col md={2}
                     className="d-flex align-items-end">

                    <Button
                        variant="primary"
                        className="w-100"
                        onClick={onSearch}
                    >
                        Search
                    </Button>

                </Col>

            </Row>

        </div>
    );
}

export default SearchBox;