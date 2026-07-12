import React from "react";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import UserRoutes from "./routes/UserRoutes";
import AdminRoutes from "./routes/AdminRoutes";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Admin */}
                <Route
                    path="/admin/*"
                    element={<AdminRoutes />}
                />

                {/* User Website */}
                <Route
                    path="/*"
                    element={<UserRoutes />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;