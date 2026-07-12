// frontend/src/services/placeService.js

import api from "./api";


// ======================================
// CREATE PLACE
// ======================================

export const createPlace = async (
    placeData
) => {

    return await api.post(
        "/places",
        placeData
    );

};


// ======================================
// GET ALL PLACES
// ======================================

export const getPlaces = async (

    page = 1,

    limit = 10

) => {

    return await api.get(

        `/places?page=${page}&limit=${limit}`

    );

};


// ======================================
// GET PLACE BY ID
// ======================================

export const getPlaceById = async (
    id
) => {

    return await api.get(
        `/places/${id}`
    );

};


// ======================================
// SEARCH PLACES
// ======================================

export const searchPlaces = async (

    place_name = "",

    district_id = ""

) => {

    return await api.get(

        `/places/search?place_name=${place_name}&district_id=${district_id}`

    );

};


// ======================================
// UPDATE PLACE
// ======================================

export const updatePlace = async (

    id,

    placeData

) => {

    return await api.put(

        `/places/${id}`,

        placeData

    );

};


// ======================================
// DELETE PLACE
// ======================================

export const deletePlace = async (
    id
) => {

    return await api.delete(
        `/places/${id}`
    );

};