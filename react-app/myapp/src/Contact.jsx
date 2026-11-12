
import { useState } from "react";

import {
    Mail,
    MapPin,
    Phone,
    Clock,
    Send,
    MessageCircle,
    Headphones,
    ArrowUpRight,
    Globe,
    CheckCircle,
    Building2
} from "lucide-react";

function Contact() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [category, setCategory] = useState("General Enquiry");
    const [message, setMessage] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        alert("Thank you! Your message has been submitted successfully.");

        setName("");
        setEmail("");
        setSubject("");
        setCategory("General Enquiry");
        setMessage("");
    }

    return (

        <div style={{ background: "#f5f7fb" }}>

            {/* Main Contact Section */}

            <div className="container py-5">

                {/* Heading */}

                <div className="text-center mb-5">

                    <span
                        className="px-3 py-2 rounded-pill small fw-bold"
                        style={{
                            background: "#e8efff",
                            color: "#315bea"
                        }}
                    >
                        CONTACT MYINVENTORY
                    </span>

                    <h1
                        className="fw-bold mt-4"
                        style={{
                            color: "#172554",
                            fontSize: "42px"
                        }}
                    >
                        Let's Start a Conversation
                    </h1>

                    <p
                        className="text-muted mx-auto mt-3"
                        style={{ maxWidth: "600px" }}
                    >
                        Have questions, feedback or need assistance?
                        Our team is ready to help you make inventory
                        management easier.
                    </p>

                </div>


                {/* Main Card */}

                <div
                    className="row g-0 overflow-hidden shadow-lg"
                    style={{
                        borderRadius: "20px",
                        background: "white"
                    }}
                >


                    {/* LEFT INFORMATION PANEL */}

                    <div
                        className="col-lg-5 p-4 p-md-5 text-white"
                        style={{
                            background: "linear-gradient(150deg, #172554, #1e40af)"
                        }}
                    >

                        <div className="d-flex align-items-center gap-2 mb-4">

                            <div
                                className="rounded-3 p-2"
                                style={{
                                    background: "rgba(255,255,255,0.15)"
                                }}
                            >
                                <Building2 size={25} />
                            </div>

                            <h5 className="fw-bold mb-0">
                                MyInventory
                            </h5>

                        </div>


                        <h2 className="fw-bold mb-3">
                            Get in Touch
                            <br />
                            With Us.
                        </h2>

                        <p
                            className="mb-5"
                            style={{ color: "#cbd5e1" }}
                        >
                            We would love to hear from you.
                            Contact us for support, suggestions
                            or any questions about MyInventory.
                        </p>


                        {/* Email Information */}

                        <div className="d-flex gap-3 mb-4">

                            <div
                                className="rounded-3 p-3"
                                style={{
                                    background: "rgba(255,255,255,0.12)"
                                }}
                            >
                                <Mail size={23} />
                            </div>

                            <div>

                                <small style={{ color: "#bfdbfe" }}>
                                    EMAIL US
                                </small>

                                <p className="fw-semibold mb-0 mt-1">
                                    support@myinventory.com
                                </p>

                            </div>

                        </div>


                        {/* Location */}

                        <div className="d-flex gap-3 mb-4">

                            <div
                                className="rounded-3 p-3"
                                style={{
                                    background: "rgba(255,255,255,0.12)"
                                }}
                            >
                                <MapPin size={23} />
                            </div>

                            <div>

                                <small style={{ color: "#bfdbfe" }}>
                                    OUR LOCATION
                                </small>

                                <p className="fw-semibold mb-0 mt-1">
                                    Madurai, Tamil Nadu, India
                                </p>

                            </div>

                        </div>


                        {/* Phone */}

                        <div className="d-flex gap-3 mb-4">

                            <div
                                className="rounded-3 p-3"
                                style={{
                                    background: "rgba(255,255,255,0.12)"
                                }}
                            >
                                <Phone size={23} />
                            </div>

                            <div>

                                <small style={{ color: "#bfdbfe" }}>
                                    CUSTOMER SUPPORT
                                </small>

                                <p className="fw-semibold mb-0 mt-1">
                                    Email Support Available
                                </p>

                            </div>

                        </div>


                        {/* Working Hours */}

                        <div className="d-flex gap-3 mb-5">

                            <div
                                className="rounded-3 p-3"
                                style={{
                                    background: "rgba(255,255,255,0.12)"
                                }}
                            >
                                <Clock size={23} />
                            </div>

                            <div>

                                <small style={{ color: "#bfdbfe" }}>
                                    WORKING HOURS
                                </small>

                                <p className="fw-semibold mb-0 mt-1">
                                    Monday - Saturday
                                </p>

                            </div>

                        </div>


                        {/* Bottom Information */}

                        <div
                            className="rounded-3 p-3 mt-4"
                            style={{
                                background: "rgba(255,255,255,0.10)"
                            }}
                        >

                            <div className="d-flex align-items-center gap-2">

                                <Headphones size={25} />

                                <div>

                                    <h6 className="fw-bold mb-1">
                                        Need Assistance?
                                    </h6>

                                    <small style={{ color: "#cbd5e1" }}>
                                        We are here to help you.
                                    </small>

                                </div>

                            </div>

                        </div>

                    </div>



                    {/* RIGHT FORM SECTION */}

                    <div className="col-lg-7 p-4 p-md-5">

                        <div className="mb-4">

                            <h3
                                className="fw-bold"
                                style={{ color: "#172554" }}
                            >
                                Send Us a Message
                            </h3>

                            <p className="text-muted">
                                Please fill in the details below.
                            </p>

                        </div>


                        <form onSubmit={handleSubmit}>


                            {/* Name */}

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control form-control-lg"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    style={{ fontSize: "15px" }}
                                />

                            </div>



                            {/* Email */}

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    className="form-control form-control-lg"
                                    placeholder="example@gmail.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    style={{ fontSize: "15px" }}
                                />

                            </div>



                            {/* Category */}

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Enquiry Type
                                </label>

                                <select
                                    className="form-select form-select-lg"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    style={{ fontSize: "15px" }}
                                >

                                    <option>General Enquiry</option>
                                    <option>Technical Support</option>
                                    <option>Product Management</option>
                                    <option>Feedback</option>
                                    <option>Other</option>

                                </select>

                            </div>



                            {/* Subject */}

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    className="form-control form-control-lg"
                                    placeholder="Enter message subject"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    required
                                    style={{ fontSize: "15px" }}
                                />

                            </div>



                            {/* Message */}

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Your Message
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="5"
                                    placeholder="Tell us how we can help you..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                    style={{
                                        resize: "none",
                                        fontSize: "15px"
                                    }}
                                ></textarea>

                            </div>



                            {/* Submit */}

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg w-100 fw-semibold py-3"
                                style={{
                                    borderRadius: "10px",
                                    background: "#315bea",
                                    border: "none"
                                }}
                            >

                                <span className="d-flex align-items-center justify-content-center gap-2">

                                    Send Message

                                    <Send size={18} />

                                </span>

                            </button>


                            <p className="text-muted text-center small mt-3 mb-0">

                                <CheckCircle
                                    size={15}
                                    className="text-success me-1"
                                />

                                Thank you for contacting MyInventory.

                            </p>

                        </form>

                    </div>

                </div>

            </div>



            {/* Bottom Information Section */}

            <div className="container pb-5">

                <div className="row g-4">

                    <div className="col-md-4">

                        <div className="bg-white rounded-4 p-4 shadow-sm h-100">

                            <Mail className="text-primary mb-3" size={30} />

                            <h5 className="fw-bold">
                                Email Support
                            </h5>

                            <p className="text-muted small mb-0">
                                Send your queries and feedback
                                through our support email.
                            </p>

                        </div>

                    </div>


                    <div className="col-md-4">

                        <div className="bg-white rounded-4 p-4 shadow-sm h-100">

                            <Globe className="text-primary mb-3" size={30} />

                            <h5 className="fw-bold">
                                Easy Access
                            </h5>

                            <p className="text-muted small mb-0">
                                Manage your product information
                                through our simple platform.
                            </p>

                        </div>

                    </div>


                    <div className="col-md-4">

                        <div className="bg-white rounded-4 p-4 shadow-sm h-100">

                            <MessageCircle className="text-primary mb-3" size={30} />

                            <h5 className="fw-bold">
                                User Feedback
                            </h5>

                            <p className="text-muted small mb-0">
                                Share your suggestions to help
                                improve our application.
                            </p>

                        </div>

                    </div>

                </div>

            </div>



            {/* Footer */}

            <footer
                className="text-white text-center py-4"
                style={{ background: "#111827" }}
            >

                <h5 className="fw-bold">
                    MyInventory
                </h5>

                <p className="text-secondary small mb-2">
                    Smart and Simple Inventory Management
                </p>

                <div
                    className="border-top border-secondary pt-3 mt-3"
                >

                    <p className="small text-secondary mb-0">
                        © 2026 MyInventory. All Rights Reserved.
                    </p>

                </div>

            </footer>

        </div>
    );
}

export default Contact;


