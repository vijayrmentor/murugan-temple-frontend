// src/routes/AdminRoutes.js

import React from "react";

import {
    Routes,
    Route,
    Navigate
} from "react-router-dom";

// Auth
import Login from "../admin/Login";
import Register from "../admin/Register";
import Logout from "../admin/Logout";

// Layout
import AdminLayout from "../layouts/AdminLayout";

// Pages
import Dashboard from "../admin/Dashboard";

import DistrictForm from "../pages/admin/district/DistrictForm";
import DistrictList from "../pages/admin/district/DistrictList";
import DistrictEdit from "../pages/admin/district/DistrictEdit";
import DistrictView from "../pages/admin/district/DistrictView";


import PlaceList from "../pages/admin/place/PlaceList";
import PlaceForm from "../pages/admin/place/PlaceForm";
import PlaceEdit from "../pages/admin/place/PlaceEdit";
import PlaceView from "../pages/admin/place/PlaceView";


import TempleForm from "../pages/admin/temple/TempleForm";
import TempleEdit from "../pages/admin/temple/TempleEdit";
import TempleList from "../pages/admin/temple/TempleList";
import TempleView from "../pages/admin/temple/TempleView";
import TempleDetails from "../pages/admin/temple/TempleDetails";

// ======================================
// GALLERY
// ======================================

import GalleryList from "../pages/admin/gallery/GalleryList";

import GalleryForm from "../pages/admin/gallery/GalleryForm";

import GalleryEdit from "../pages/admin/gallery/GalleryEdit";

import GalleryView from "../pages/admin/gallery/GalleryView";


function AdminRoutes() {

    return (

        <Routes>

            {/* Authentication */}

            <Route
                path="login"
                element={<Login />}
            />

            <Route
                path="register"
                element={<Register />}
            />
               <Route
                 path="logout"
                 element={<Logout />}
               />
            {/* Admin Panel */}

            <Route
                path="/"
                element={<AdminLayout />}
            >

                <Route
                    index
                    element={
                        <Navigate
                            to="dashboard"
                            replace
                        />
                    }
                />

                <Route
                    path="dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="district"
                    element={<DistrictList />}
                />

                <Route
                    path="district/add"
                    element={<DistrictForm />}
                />

                <Route
                    path="district/edit/:id"
                    element={<DistrictEdit />}
                />
                <Route
                   path="district/view/:id"
                  element={<DistrictView />}
                />
                 {/* ======================================
                    PLACE
                ====================================== */}

                <Route
                    path="place"
                    element={<PlaceList />}
                />

                <Route
                    path="place/add"
                    element={<PlaceForm />}
                />

                <Route
                    path="place/edit/:id"
                    element={<PlaceEdit />}
                />

                <Route
                    path="place/view/:id"
                    element={<PlaceView />}
                /> 
             
                 {/* Temple Add Form */}

            <Route

                path="temple/add"
                element={<TempleForm />}
            />
        
            <Route
    path="temple/edit/:id"
    element={<TempleEdit />}
/>


<Route
    path="temple"
    element={<TempleList />}
/>

<Route

    path="temple/view/:id"

    element={
        <TempleView />
    }

/>

          <Route
            path="temples"
            element={<TempleDetails />}
            />
            


            {/* ======================================
                    GALLERY
                ====================================== */}

                <Route
                    path="gallery"
                    element={<GalleryList />}
                />

                <Route
                    path="gallery/add"
                    element={<GalleryForm />}
                />

                <Route
                    path="gallery/edit/:id"
                    element={<GalleryEdit />}
                />

                <Route
                    path="gallery/view/:id"
                    element={<GalleryView />}
                />


                
                </Route>
        </Routes>
    );
}

export default AdminRoutes;