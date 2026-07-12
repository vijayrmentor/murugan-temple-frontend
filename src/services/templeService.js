// frontend/src/services/templeService.js

import api from "./api";


// ======================================
// CREATE TEMPLE
// ======================================

export const createTemple = async (
    templeData
) => {

    return await api.post(

        "/temples",

        templeData,

        {

            headers: {

                "Content-Type":

                    "multipart/form-data"

            }

        }

    );

};


// ======================================
// GET ALL TEMPLES
// ======================================

export const getTemples = async (

    page = 1,

    limit = 10

) => {

    return await api.get(

        `/temples?page=${page}&limit=${limit}`

    );

};


// ======================================
// GET TEMPLE BY ID
// ======================================

export const getTempleById = async (
    id
) => {

    return await api.get(

        `/temples/${id}`

    );

};

// =================================
// GET ALL TEMPLES
// =================================

export const getTempleList = async () => {

    return await api.get(

        "/temples"

    );

};


// ======================================
// SEARCH TEMPLES
// ======================================

export const searchTemples = async (

    temple_name = "",

    district_id = "",

    place_id = "",

    status = ""

) => {

    const params = new URLSearchParams();

    if (temple_name) {

        params.append(

            "temple_name",

            temple_name

        );

    }

    if (district_id) {

        params.append(

            "district_id",

            district_id

        );

    }

    if (place_id) {

        params.append(

            "place_id",

            place_id

        );

    }

    if (

        status !== "" &&

        status !== null

    ) {

        params.append(

            "status",

            status

        );

    }

    return await api.get(

        `/temples/search?${params.toString()}`

    );

};


// ======================================
// UPDATE TEMPLE
// ======================================

export const updateTemple = async (

    id,

    templeData

) => {

    return await api.put(

        `/temples/${id}`,

        templeData,

        {

            headers: {

                "Content-Type":

                    "multipart/form-data"

            }

        }

    );

};


// ======================================
// DELETE TEMPLE
// ======================================

export const deleteTemple = async (
    id
) => {

    return await api.delete(

        `/temples/${id}`

    );

};