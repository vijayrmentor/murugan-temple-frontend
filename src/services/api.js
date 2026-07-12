// frontend/src/services/api.js

import axios from "axios";

const api = axios.create({

    // Backend URL
    baseURL:
        "http://localhost:5000/api",

    // Required for express-session
    withCredentials: true,

    headers: {

        "Content-Type":
            "application/json"
    }
});


// =====================================
// REQUEST INTERCEPTOR
// =====================================

api.interceptors.request.use(

    (config) => {

        return config;
    },

    (error) => {

        return Promise.reject(
            error
        );
    }
);


// =====================================
// RESPONSE INTERCEPTOR
// =====================================

api.interceptors.response.use(

    (response) => {

        return response;
    },

    (error) => {

        console.error(

            "API Error :",

            error.response ||
            error.message

        );

        return Promise.reject(
            error
        );
    }
);

export default api;