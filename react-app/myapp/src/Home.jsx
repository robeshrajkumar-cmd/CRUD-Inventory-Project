
import { Link } from "react-router-dom";
import {
    Package,
    Boxes,
    BarChart3,
    ShieldCheck,
    ArrowRight
} from "lucide-react";

function Home() {
    return (
        <div>

            {/* Hero Section */}
            <div className="bg-primary text-white py-5">
                <div className="container py-5 text-center">

                    <Package size={60} className="mb-3" />

                    <h1 className="display-4 fw-bold">
                        MyInventory
                    </h1>

                    <h3 className="fw-semibold mt-3">
                        Smart Inventory Management System
                    </h3>

                    <p className="lead mt-3">
                        Manage your products, monitor stock levels,
                        and organize your inventory easily.
                    </p>

                    <Link
                        to="/login"
                        className="btn btn-light btn-lg mt-3 px-4 fw-semibold"
                    >
                        Login to Dashboard
                        <ArrowRight size={18} className="ms-2" />
                    </Link>

                </div>
            </div>

            {/* Features Section */}
            <div className="container py-5">

                <div className="text-center mb-5">
                    <h2 className="fw-bold">
                        Everything You Need
                    </h2>

                    <p className="text-muted">
                        Simple and powerful inventory management features.
                    </p>
                </div>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100 text-center p-4">
                            <Package size={45} className="text-primary mx-auto mb-3" />

                            <h5 className="fw-bold">
                                Product Management
                            </h5>

                            <p className="text-muted">
                                Easily add, edit, delete and manage your products.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100 text-center p-4">
                            <Boxes size={45} className="text-success mx-auto mb-3" />

                            <h5 className="fw-bold">
                                Stock Management
                            </h5>

                            <p className="text-muted">
                                Track product quantities and manage stock efficiently.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100 text-center p-4">
                            <BarChart3 size={45} className="text-warning mx-auto mb-3" />

                            <h5 className="fw-bold">
                                Inventory Overview
                            </h5>

                            <p className="text-muted">
                                View and organize your inventory details in one place.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Section */}
            <div className="bg-light py-4 text-center">
                <ShieldCheck size={25} className="text-primary mb-2" />

                <h5 className="fw-bold">
                    Manage Your Inventory with Confidence
                </h5>

                <p className="text-muted mb-0">
                    MyInventory - Simple, Smart and Reliable.
                </p>
            </div>

            {/* Footer */}
            <footer className="bg-dark text-white text-center py-3">
                <p className="mb-0">
                    © 2026 MyInventory. All Rights Reserved.
                </p>
            </footer>

        </div>
    );
}

export default Home;

