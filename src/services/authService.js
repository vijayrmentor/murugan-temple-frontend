// frontend/src/services/authService.js

import api from "./api";

export const register = (data) => {

    return api.post(

        "/auth/register",

        data
    );
};


export const login = (data) => {

    return api.post(

        "/auth/login",

        data
    );
};


export const logout = () => {

    return api.get(

        "/auth/logout"
    );
};


export const checkLogin = () => {

    return api.get(

        "/auth/check-login"
    );
};