// frontend/src/services/districtService.js

import api from "./api";


// ======================================
// CREATE DISTRICT
// ======================================

export const createDistrict = async (
    districtData
) => {

    return await api.post(
        "/districts",
        districtData
    );
};


// ======================================
// GET ALL DISTRICTS
// ======================================

// export const getDistricts = async () => {

//     return await api.get(
//         "/districts"
//     );
// };

export const getDistricts = async (

    page = 1,

    limit = 10

) => {

    return await api.get(

        `/districts?page=${page}&limit=${limit}`

    );

};

// ======================================
// GET DISTRICT BY ID
// ======================================

export const getDistrictById = async (
    id
) => {

    return await api.get(
        `/districts/${id}`
    );
};


// ======================================
// SEARCH DISTRICTS
// ======================================

export const searchDistricts = async (
    keyword
) => {

    return await api.get(
        `/districts/search?district_name=${keyword}`
    );
};


// ======================================
// UPDATE DISTRICT
// ======================================

export const updateDistrict = async (
    id,
    districtData
) => {

    return await api.put(
        `/districts/${id}`,
        districtData
    );
};


// ======================================
// DELETE DISTRICT
// ======================================

export const deleteDistrict = async (
    id
) => {

    return await api.delete(
        `/districts/${id}`
    );
};

