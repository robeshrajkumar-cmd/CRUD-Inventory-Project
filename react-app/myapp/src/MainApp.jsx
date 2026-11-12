
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import App from "./App";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Login from "./Login";

function MainApp() {
    const location = useLocation();
    const token = sessionStorage.getItem("token");

    return (
        <>
            {location.pathname !== "/dashboard" && <Navbar />}

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />

                <Route
                    path="/dashboard"
                    element={
                        token ? <App /> : <Navigate to="/login" replace />
                    }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    );
}

export default MainApp;
