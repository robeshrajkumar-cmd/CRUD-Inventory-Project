
import {
    Package,
    Database,
    Settings,
    ClipboardList,
    CheckCircle,
    Layers,
    Users,
    ArrowUpRight
} from "lucide-react";

function About() {

    return (
        <div className="bg-white">

            {/* Top Header */}
            <div className="container py-5">

                <div className="row align-items-center g-5">

                    {/* Left Content */}
                    <div className="col-lg-7">

                        <span className="badge bg-primary-subtle text-primary px-3 py-2 mb-3">
                            ABOUT OUR PLATFORM
                        </span>

                        <h1 className="fw-bold display-5 mb-4">
                            A Better Way to
                            <span className="text-primary"> Manage </span>
                            Your Inventory
                        </h1>

                        <p className="text-secondary fs-5">
                            MyInventory is a modern product management
                            application designed to simplify inventory
                            operations and help businesses maintain
                            organized product records.
                        </p>

                        <p className="text-muted">
                            Our platform provides simple tools to add,
                            update, delete and view products. It helps
                            users manage product information in a
                            centralized system with an easy-to-use interface.
                        </p>

                        <div className="d-flex flex-wrap gap-3 mt-4">

                            <div className="d-flex align-items-center gap-2">
                                <CheckCircle className="text-success" size={20} />
                                <span>Easy Management</span>
                            </div>

                            <div className="d-flex align-items-center gap-2">
                                <CheckCircle className="text-success" size={20} />
                                <span>Organized Records</span>
                            </div>

                        </div>

                    </div>

                    {/* Right Illustration Panel */}
                    <div className="col-lg-5">

                        <div className="rounded-4 p-4 shadow-sm"
                            style={{
                                background: "#172554",
                                color: "white"
                            }}>

                            <div className="d-flex justify-content-between align-items-center mb-4">

                                <div>
                                    <small className="text-white-50">
                                        MY INVENTORY
                                    </small>

                                    <h4 className="fw-bold mt-1">
                                        Management System
                                    </h4>
                                </div>

                                <Package size={38} />

                            </div>

                            <div className="bg-white rounded-3 p-3 text-dark mb-3">

                                <div className="d-flex align-items-center gap-3">

                                    <div className="bg-primary-subtle text-primary p-3 rounded-3">
                                        <Layers size={27} />
                                    </div>

                                    <div>
                                        <h6 className="fw-bold mb-1">
                                            Product Management
                                        </h6>

                                        <small className="text-muted">
                                            Manage product details
                                        </small>
                                    </div>

                                    <ArrowUpRight className="ms-auto text-primary" />

                                </div>

                            </div>

                            <div className="bg-white rounded-3 p-3 text-dark mb-3">

                                <div className="d-flex align-items-center gap-3">

                                    <div className="bg-success-subtle text-success p-3 rounded-3">
                                        <Database size={27} />
                                    </div>

                                    <div>
                                        <h6 className="fw-bold mb-1">
                                            Data Management
                                        </h6>

                                        <small className="text-muted">
                                            Maintain product records
                                        </small>
                                    </div>

                                    <ArrowUpRight className="ms-auto text-success" />

                                </div>

                            </div>

                            <div className="bg-white rounded-3 p-3 text-dark">

                                <div className="d-flex align-items-center gap-3">

                                    <div className="bg-warning-subtle text-warning p-3 rounded-3">
                                        <ClipboardList size={27} />
                                    </div>

                                    <div>
                                        <h6 className="fw-bold mb-1">
                                            Stock Organization
                                        </h6>

                                        <small className="text-muted">
                                            Keep inventory organized
                                        </small>
                                    </div>

                                    <ArrowUpRight className="ms-auto text-warning" />

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* What We Do Section */}
            <div className="py-5" style={{ background: "#f8fafc" }}>

                <div className="container">

                    <div className="mb-5">

                        <small className="text-primary fw-bold">
                            WHAT WE DO
                        </small>

                        <h2 className="fw-bold mt-2">
                            Everything in One Place
                        </h2>

                        <p className="text-muted">
                            Essential tools to make product management simple.
                        </p>

                    </div>

                    <div className="row g-4">

                        <div className="col-md-3">

                            <div className="h-100 p-4 bg-white rounded-3 border">

                                <Package size={32} className="text-primary mb-3" />

                                <h5 className="fw-bold">
                                    Add Products
                                </h5>

                                <p className="text-muted small mb-0">
                                    Add new products with their details
                                    and quantities.
                                </p>

                            </div>

                        </div>

                        <div className="col-md-3">

                            <div className="h-100 p-4 bg-white rounded-3 border">

                                <Settings size={32} className="text-success mb-3" />

                                <h5 className="fw-bold">
                                    Update Products
                                </h5>

                                <p className="text-muted small mb-0">
                                    Easily modify existing product
                                    information.
                                </p>

                            </div>

                        </div>

                        <div className="col-md-3">

                            <div className="h-100 p-4 bg-white rounded-3 border">

                                <Database size={32} className="text-warning mb-3" />

                                <h5 className="fw-bold">
                                    View Products
                                </h5>

                                <p className="text-muted small mb-0">
                                    View and organize all available
                                    product records.
                                </p>

                            </div>

                        </div>

                        <div className="col-md-3">

                            <div className="h-100 p-4 bg-white rounded-3 border">

                                <ClipboardList size={32} className="text-danger mb-3" />

                                <h5 className="fw-bold">
                                    Delete Products
                                </h5>

                                <p className="text-muted small mb-0">
                                    Remove unwanted products from
                                    the inventory.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* Technology Section */}
            <div className="container py-5">

                <div className="row align-items-center g-4">

                    <div className="col-md-6">

                        <small className="text-primary fw-bold">
                            OUR TECHNOLOGY
                        </small>

                        <h2 className="fw-bold mt-2">
                            Built with Modern Technologies
                        </h2>

                        <p className="text-muted mt-3">
                            MyInventory uses modern web technologies
                            to provide a smooth and efficient product
                            management experience.
                        </p>

                    </div>

                    <div className="col-md-6">

                        <div className="row g-3">

                            <div className="col-6">
                                <div className="p-3 border rounded-3 text-center">
                                    <h5 className="fw-bold text-primary">React.js</h5>
                                    <small className="text-muted">Frontend</small>
                                </div>
                            </div>

                            <div className="col-6">
                                <div className="p-3 border rounded-3 text-center">
                                    <h5 className="fw-bold text-success">Node.js</h5>
                                    <small className="text-muted">Backend</small>
                                </div>
                            </div>

                            <div className="col-6">
                                <div className="p-3 border rounded-3 text-center">
                                    <h5 className="fw-bold text-warning">Express.js</h5>
                                    <small className="text-muted">API</small>
                                </div>
                            </div>

                            <div className="col-6">
                                <div className="p-3 border rounded-3 text-center">
                                    <h5 className="fw-bold text-danger">MongoDB</h5>
                                    <small className="text-muted">Database</small>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* Bottom Section */}
            <div className="py-5 text-white"
                style={{ background: "#172554" }}>

                <div className="container text-center py-3">

                    <Users size={38} className="mb-3" />

                    <h2 className="fw-bold">
                        Simple. Organized. Efficient.
                    </h2>

                    <p className="text-white-50 mb-0">
                        MyInventory – Your Products, Your Control.
                    </p>

                </div>

            </div>


            {/* Footer */}
            <footer className="bg-dark text-white text-center py-3">

                <p className="mb-0 small">
                    © 2026 MyInventory. All Rights Reserved.
                </p>

            </footer>

        </div>
    );
}

export default About;

