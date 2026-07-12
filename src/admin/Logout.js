import { useEffect } from "react";

import {
    useNavigate
} from "react-router-dom";

function Logout() {

    const navigate = useNavigate();

    useEffect(() => {

        // Remove stored login details
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("admin");

        // Remove session storage if used
        sessionStorage.clear();

        // Redirect to login page
        navigate(
            "/admin/login",
            { replace: true }
        );

    }, [navigate]);

    return null;

}

export default Logout;