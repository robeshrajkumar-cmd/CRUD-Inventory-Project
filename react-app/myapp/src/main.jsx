
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import MainApp from "./MainApp";
import "./App.css";
import "./axiosConfig";
import "bootstrap/dist/css/bootstrap.min.css";


ReactDOM.createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <MainApp />
    </BrowserRouter>
);
