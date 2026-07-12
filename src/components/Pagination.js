// src/components/Pagination.js

import React from "react";
import { Pagination } from "react-bootstrap";

function CustomPagination({

    currentPage,

    totalPages,

    onPageChange

}) {

    if (totalPages <= 1) {

        return null;

    }

    const pageItems = [];

    for (let page = 1; page <= totalPages; page++) {

        pageItems.push(

            <Pagination.Item

                key={page}

                active={page === currentPage}

                onClick={() => onPageChange(page)}

            >

                {page}

            </Pagination.Item>

        );

    }

    return (

        <Pagination
            className="justify-content-center mt-3"
        >

            <Pagination.First

                disabled={currentPage === 1}

                onClick={() => onPageChange(1)}

            />

            <Pagination.Prev

                disabled={currentPage === 1}

                onClick={() => onPageChange(currentPage - 1)}

            />

            {pageItems}

            <Pagination.Next

                disabled={currentPage === totalPages}

                onClick={() => onPageChange(currentPage + 1)}

            />

            <Pagination.Last

                disabled={currentPage === totalPages}

                onClick={() => onPageChange(totalPages)}

            />

        </Pagination>

    );

}

export default CustomPagination;