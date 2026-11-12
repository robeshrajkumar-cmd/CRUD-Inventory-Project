
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const token = sessionStorage.getItem("token");

    function logout() {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        navigate("/login");
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <Link className="navbar-brand" to="/">MyInventory</Link>

            <div className="ms-auto d-flex gap-3 align-items-center">
                <Link className="nav-link text-white" to="/">Home</Link>
                <Link className="nav-link text-white" to="/about">About</Link>
                <Link className="nav-link text-white" to="/contact">Contact</Link>

                {token ? (
                    <button className="btn btn-danger" onClick={logout}>
                        Logout
                    </button>
                ) : (
                    <Link className="btn btn-primary" to="/login">
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
