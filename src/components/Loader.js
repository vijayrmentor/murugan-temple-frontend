// src/components/Loader.js

import React from "react";
import { Spinner } from "react-bootstrap";

function Loader({
    message = "Loading..."
}) {

    return (

        <div
            className="
                d-flex
                flex-column
                justify-content-center
                align-items-center
                p-5
            "
        >

            <Spinner
                animation="border"
                role="status"
            >
                <span className="visually-hidden">
                    Loading
                </span>
            </Spinner>

            <div className="mt-3">
                {message}
            </div>

        </div>
    );
}

export default Loader;