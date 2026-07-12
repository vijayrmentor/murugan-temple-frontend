// src/utils/constants.js


// =====================
// API URL
// =====================

export const API_URL =
    "http://localhost:5000/api";


// =====================
// Upload URL
// =====================

export const IMAGE_URL =
    "http://localhost:5000/uploads";


// =====================
// Pagination
// =====================

export const PAGE_SIZE = 10;

export const PAGE_LIMIT = 10;


// =====================
// Session
// =====================

export const SESSION_TIMEOUT =
    24 * 60 * 60 * 1000;


// =====================
// Default Image
// =====================

export const DEFAULT_IMAGE =
    "/images/no-image.jpg";


// =====================
// Status
// =====================

export const ACTIVE = 1;

export const INACTIVE = 0;


// =====================
// Application
// =====================

export const APP_NAME =
    "Temple Website";

export const APP_VERSION =
    "1.0";


// =====================
// Messages
// =====================

export const MESSAGE = {

    SAVE:
        "Record Saved Successfully",

    UPDATE:
        "Record Updated Successfully",

    DELETE:
        "Record Deleted Successfully",

    LOGIN:
        "Login Successful",

    LOGOUT:
        "Logout Successful",

    ERROR:
        "Something Went Wrong"
};


// =====================
// Admin Menu
// =====================

export const ADMIN_MENU = [

    {
        id: 1,
        title: "Dashboard",
        path: "/admin/dashboard"
    },

    {
        id: 2,
        title: "District Master",
        path: "/admin/district"
    },

    {
        id: 3,
        title: "Place Master",
        path: "/admin/place"
    },

    {
        id: 4,
        title: "Temple Master",
        path: "/admin/temple"
    }
];


// =====================
// Public Menu
// =====================

export const USER_MENU = [

    {
        id: 1,
        title: "Home",
        path: "/"
    },

    {
        id: 2,
        title: "Search Temple",
        path: "/search"
    },

    {
        id: 3,
        title: "Temple List",
        path: "/temples"
    }
];