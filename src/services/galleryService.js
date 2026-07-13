// frontend/src/services/galleryService.js

import api from "./api";



// ======================================
// CREATE GALLERY
// ======================================

export const createGallery = async (

    galleryData

) => {

    return await api.post(

        "/gallery",

        galleryData,

        {

            headers: {

                "Content-Type":

                    "multipart/form-data"

            }

        }

    );

};



// ======================================
// GET ALL GALLERIES
// ======================================

export const getGalleries = async (

    page = 1,

    limit = 10

) => {

    return await api.get(

        `/gallery?page=${page}&limit=${limit}`

    );

};



// ======================================
// GET GALLERY BY ID
// ======================================

export const getGalleryById = async (

    id

) => {

    return await api.get(

        `/gallery/${id}`

    );

};



// ======================================
// SEARCH GALLERY
// ======================================

export const searchGallery = async (

    temple_id = "",

    image_title = "",

    status = ""

) => {


    const params =

        new URLSearchParams();



    if (temple_id) {


        params.append(

            "temple_id",

            temple_id

        );

    }



    if (image_title) {


        params.append(

            "image_title",

            image_title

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

        `/gallery/search?${params.toString()}`

    );


};



// ======================================
// UPDATE GALLERY
// ======================================

export const updateGallery = async (

    id,

    galleryData

) => {


    return await api.put(

        `/gallery/${id}`,

        galleryData,

        {

            headers: {

                "Content-Type":

                    "multipart/form-data"

            }

        }

    );

};



// ======================================
// DELETE GALLERY
// ======================================

export const deleteGallery = async (

    id

) => {


    return await api.delete(

        `/gallery/${id}`

    );

};