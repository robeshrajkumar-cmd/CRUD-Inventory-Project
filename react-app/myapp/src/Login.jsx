
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    function login() {
        axios.post("https://crud-inventory-backend.onrender.com/users/login", {
            email: email,
            password: password
        })
        .then((res) => {
            sessionStorage.setItem("token", res.data.token);
            sessionStorage.setItem("user", res.data.user);
            navigate("/dashboard");
        })
        .catch(() => {
            setMessage("Invalid Email or Password");
        });
    }

    return (
        <div className="container d-flex justify-content-center py-5">
            <div className="card p-4 shadow" style={{ width: "380px" }}>
                <h3 className="text-center mb-4">Admin Login</h3>

                {message && (
                    <p className="text-danger text-center">{message}</p>
                )}

                <label>Email</label>
                <input
                    className="form-control mb-3"
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label>Password</label>
                <input
                    className="form-control mb-3"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="btn btn-primary w-100" onClick={login}>
                    Login
                </button>
            </div>
        </div>
    );
}

export default Login;
