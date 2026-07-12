// src/routes/UserRoutes.js

import React from "react";

import {
    Routes,
    Route
} from "react-router-dom";

import UserLayout  from "../layouts/UserLayout";

// Pages
import Home  from "../pages/Home";

import About from "../pages/About";

//import Contact    from "../pages/Contact";

// Temple Pages
//import TempleList from "../pages/TempleList";

//import TempleView from "../pages/TempleView";

// Not Found
//import NotFound from "../pages/NotFound";

function UserRoutes() {

    return (

        <Routes>

            {/* Website Layout */}

            <Route
                path="/"
                element={<UserLayout />}
            >

                {/* Home */}
                <Route
                    index
                    element={<Home />}
                />

                {/* About */}
                <Route
                    path="about"
                    element={<About />}
                />

                

            </Route>

            
        </Routes>

    );
}

export default UserRoutes;