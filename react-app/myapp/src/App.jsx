

import { useState, useEffect } from "react";
import axios from "axios";
import {
    Pencil, Trash2, Package, LayoutDashboard,
    ShoppingBag, Boxes, Search, Plus
} from "lucide-react";

function App() {

    const [data, setData] = useState([]);
    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState("");
    const [id, setId] = useState("");
    const [message, setMessage] = useState("");
    const [search, setSearch] = useState("");

    const url = "http://localhost:3000/products";

    function showMessage(msg) {
        setMessage("");

        setTimeout(() => {
            setMessage(msg);
        }, 50);

        setTimeout(() => {
            setMessage("");
        }, 6050);
    }

    function getData() {
        axios.get(url + "/get").then((res) => {
            setData(res.data);
        });
    }

    useEffect(() => {
        getData();
    }, []);

    function addData() {
        if (name === "" || quantity === "") {
            showMessage("Please enter all details");
            return;
        }

        axios.post(url + "/add", {
            name: name,
            quantity: Number(quantity)
        }).then(() => {
            getData();
            setName("");
            setQuantity("");
            showMessage("Product Added Successfully");
        });
    }

    function editData(item) {
        setId(item._id);
        setName(item.name);
        setQuantity(item.quantity);
    }

    function updateData() {
        if (id === "") {
            showMessage("Please select a product to update");
            return;
        }

        axios.put(url + "/update/" + id, {
            name: name,
            quantity: Number(quantity)
        }).then(() => {
            getData();
            setId("");
            setName("");
            setQuantity("");
            showMessage("Product Updated Successfully");
        });
    }

    function deleteData(id) {
        axios.delete(url + "/delete/" + id).then(() => {
            getData();
            showMessage("Product Deleted Successfully");
        });
    }

    const filteredData = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={s.page}>

            <style>
                {`
                    @keyframes slideMessage {
                        from {
                            transform: translateX(120%);
                            opacity: 0;
                        }
                        to {
                            transform: translateX(0);
                            opacity: 1;
                        }
                    }
                `}
            </style>

            {/* SUCCESS NOTIFICATION */}
            {message && (
                <div style={s.message}>
                    <span>✓</span>
                    {message}
                </div>
            )}

            {/* SIDEBAR */}
            <div style={s.sidebar}>
                <div style={s.logo}>
                    <Package size={28} color="white" />
                    <span>MyInventory</span>
                </div>

                <p style={s.menuTitle}>MENU</p>

                <div style={s.activeMenu}>
                    <LayoutDashboard size={19} />
                    Dashboard
                </div>

                <div style={s.menu}>
                    <ShoppingBag size={19} />
                    Products
                </div>

                <div style={s.menu}>
                    <Boxes size={19} />
                    Inventory
                </div>

                <div style={s.sidebarBottom}>
                    <div style={s.profileCircle}>A</div>
                    <div>
                        <b style={{ color: "white" }}>Admin</b>
                        <p style={{ color: "#94a3b8", margin: 0, fontSize: 12 }}>
                            Administrator
                        </p>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT */}
            <div style={s.main}>

                <div style={s.topbar}>
                    <div>
                        <h2 style={s.welcome}>Dashboard Overview</h2>
                        <p style={s.date}>Manage your products and inventory</p>
                    </div>

                    <div style={s.adminTag}>
                        <div style={s.onlineDot}></div>
                        Admin Panel
                    </div>
                </div>

                {/* SUMMARY CARDS */}
                <div style={s.cards}>

                    <div style={s.card}>
                        <div style={s.cardIcon}>
                            <Package size={23} color="#2563eb" />
                        </div>
                        <p style={s.cardLabel}>Total Products</p>
                        <h2 style={s.cardNumber}>{data.length}</h2>
                    </div>

                    <div style={s.card}>
                        <div style={{ ...s.cardIcon, background: "#dcfce7" }}>
                            <Boxes size={23} color="#16a34a" />
                        </div>
                        <p style={s.cardLabel}>Total Quantity</p>
                        <h2 style={s.cardNumber}>
                            {data.reduce((total, item) => total + Number(item.quantity), 0)}
                        </h2>
                    </div>

                    <div style={s.card}>
                        <div style={{ ...s.cardIcon, background: "#f3e8ff" }}>
                            <ShoppingBag size={23} color="#9333ea" />
                        </div>
                        <p style={s.cardLabel}>Inventory Status</p>
                        <h2 style={{ ...s.cardNumber, fontSize: 19 }}>
                            {data.length > 0 ? "Active" : "Empty"}
                        </h2>
                    </div>

                </div>

                {/* FORM CARD */}
                <div style={s.formCard}>

                    <div style={s.sectionHeader}>
                        <div>
                            <h3 style={s.sectionTitle}>
                                {id ? "Edit Product" : "Add New Product"}
                            </h3>
                            <p style={s.sectionSub}>
                                Enter your product information below
                            </p>
                        </div>

                        <div style={s.formIcon}>
                            <Plus size={23} color="white" />
                        </div>
                    </div>

                    <div style={s.formGrid}>

                        <div>
                            <label style={s.label}>Product Name</label>
                            <input
                                style={s.input}
                                placeholder="Enter product name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div>
                            <label style={s.label}>Quantity</label>
                            <input
                                style={s.input}
                                type="number"
                                placeholder="Enter quantity"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                            />
                        </div>

                    </div>

                    <div style={s.formButtons}>
                        <button style={s.addBtn} onClick={addData}>
                            <Plus size={18} />
                            Add Product
                        </button>

                        <button style={s.updateBtn} onClick={updateData}>
                            <Pencil size={17} />
                            Update Product
                        </button>

                        {id !== "" && (
                            <button
                                style={s.cancelBtn}
                                onClick={() => {
                                    setId("");
                                    setName("");
                                    setQuantity("");
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                </div>

                {/* TABLE CARD */}
                <div style={s.tableCard}>

                    <div style={s.tableTop}>
                        <div>
                            <h3 style={s.sectionTitle}>Product Inventory</h3>
                            <p style={s.sectionSub}>
                                All your products in one place
                            </p>
                        </div>

                        <div style={s.searchBox}>
                            <Search size={18} color="#94a3b8" />
                            <input
                                style={s.searchInput}
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div style={{ overflowX: "auto" }}>
                        <table style={s.table}>
                            <thead>
                                <tr>
                                    <th style={s.th}>PRODUCT NAME</th>
                                    <th style={s.th}>QUANTITY</th>
                                    <th style={s.th}>STATUS</th>
                                    <th style={s.th}>EDIT</th>
                                    <th style={s.th}>DELETE</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredData.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={s.empty}>
                                            No products found
                                        </td>
                                    </tr>
                                ) : (
                                    filteredData.map((item) => (
                                        <tr key={item._id}>
                                            <td style={s.td}>
                                                <div style={s.productName}>
                                                    <div style={s.productIcon}>
                                                        <Package size={18} color="#4f46e5" />
                                                    </div>
                                                    <b>{item.name}</b>
                                                </div>
                                            </td>

                                            <td style={s.td}>
                                                <span style={s.quantity}>
                                                    {item.quantity}
                                                </span>
                                            </td>

                                            <td style={s.td}>
                                                <span style={s.status}>
                                                    Active
                                                </span>
                                            </td>

                                            <td style={s.td}>
                                                <button
                                                    style={s.editBtn}
                                                    onClick={() => editData(item)}
                                                    title="Edit"
                                                >
                                                    <Pencil size={17} />
                                                </button>
                                            </td>

                                            <td style={s.td}>
                                                <button
                                                    style={s.deleteBtn}
                                                    onClick={() => deleteData(item._id)}
                                                    title="Delete"
                                                >
                                                    <Trash2 size={17} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <p style={s.footerText}>
                        Showing {filteredData.length} of {data.length} products
                    </p>

                </div>

            </div>
        </div>
    );
}

const s = {

    page: {
        minHeight: "100vh",
        display: "flex",
        background: "#f1f5f9",
        fontFamily: "Arial, sans-serif",
        color: "#1e293b"
    },

    sidebar: {
        width: "235px",
        minHeight: "100vh",
        background: "#111827",
        padding: "28px 18px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0
    },

    logo: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        fontSize: "20px",
        fontWeight: "bold",
        color: "white",
        marginBottom: "50px"
    },

    menuTitle: {
        color: "#64748b",
        fontSize: "11px",
        fontWeight: "bold",
        letterSpacing: "2px",
        marginBottom: "15px"
    },

    activeMenu: {
        display: "flex",
        alignItems: "center",
        gap: "13px",
        background: "linear-gradient(90deg,#4f46e5,#7c3aed)",
        color: "white",
        padding: "14px",
        borderRadius: "9px",
        marginBottom: "12px",
        fontWeight: "bold"
    },

    menu: {
        display: "flex",
        alignItems: "center",
        gap: "13px",
        color: "#94a3b8",
        padding: "14px",
        marginBottom: "8px"
    },

    sidebarBottom: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginTop: "auto",
        borderTop: "1px solid #334155",
        paddingTop: "25px"
    },

    profileCircle: {
        width: "38px",
        height: "38px",
        borderRadius: "50%",
        background: "#4f46e5",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold"
    },

    main: {
        flex: 1,
        padding: "35px",
        minWidth: 0
    },

    topbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        marginBottom: "30px"
    },

    welcome: {
        fontSize: "27px",
        margin: 0,
        color: "#0f172a"
    },

    date: {
        color: "#64748b",
        marginTop: "8px",
        fontSize: "14px"
    },

    adminTag: {
        display: "flex",
        alignItems: "center",
        gap: "9px",
        background: "white",
        padding: "11px 17px",
        borderRadius: "25px",
        fontSize: "13px",
        fontWeight: "bold"
    },

    onlineDot: {
        width: "9px",
        height: "9px",
        borderRadius: "50%",
        background: "#22c55e"
    },

    cards: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
        gap: "20px",
        marginBottom: "28px"
    },

    card: {
        background: "white",
        padding: "23px",
        borderRadius: "14px",
        boxShadow: "0 3px 15px rgba(15,23,42,0.04)"
    },

    cardIcon: {
        width: "45px",
        height: "45px",
        borderRadius: "12px",
        background: "#dbeafe",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },

    cardLabel: {
        color: "#64748b",
        fontSize: "14px",
        marginTop: "18px",
        marginBottom: "8px"
    },

    cardNumber: {
        fontSize: "27px",
        color: "#0f172a",
        margin: 0
    },

    formCard: {
        background: "white",
        padding: "28px",
        borderRadius: "15px",
        marginBottom: "28px",
        boxShadow: "0 3px 15px rgba(15,23,42,0.04)"
    },

    sectionHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px"
    },

    sectionTitle: {
        fontSize: "19px",
        color: "#0f172a",
        margin: "0 0 7px"
    },

    sectionSub: {
        color: "#94a3b8",
        fontSize: "13px",
        margin: 0
    },

    formIcon: {
        width: "43px",
        height: "43px",
        borderRadius: "12px",
        background: "linear-gradient(135deg,#4f46e5,#9333ea)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },

    message: {
        position: "fixed",
        top: "20px",
        right: "20px",
        background: "#16a34a",
        color: "white",
        padding: "16px 25px",
        borderRadius: "9px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        fontWeight: "bold",
        fontSize: "14px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        zIndex: 9999,
        animation: "slideMessage 0.6s ease-out"
    },

    formGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: "22px"
    },

    label: {
        display: "block",
        fontSize: "13px",
        fontWeight: "bold",
        color: "#475569",
        marginBottom: "9px"
    },

    input: {
        width: "100%",
        padding: "14px",
        border: "1px solid #e2e8f0",
        borderRadius: "9px",
        outline: "none",
        boxSizing: "border-box",
        fontSize: "14px",
        background: "#f8fafc"
    },

    formButtons: {
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        marginTop: "25px"
    },

    addBtn: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: "linear-gradient(90deg,#4f46e5,#7c3aed)",
        color: "white",
        border: "none",
        borderRadius: "9px",
        padding: "13px 21px",
        fontWeight: "bold",
        cursor: "pointer"
    },

    updateBtn: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: "#0f9f6e",
        color: "white",
        border: "none",
        borderRadius: "9px",
        padding: "13px 21px",
        fontWeight: "bold",
        cursor: "pointer"
    },

    cancelBtn: {
        background: "#64748b",
        color: "white",
        border: "none",
        borderRadius: "9px",
        padding: "13px 21px",
        cursor: "pointer"
    },

    tableCard: {
        background: "white",
        padding: "28px",
        borderRadius: "15px",
        boxShadow: "0 3px 15px rgba(15,23,42,0.04)"
    },

    tableTop: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        marginBottom: "25px"
    },

    searchBox: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        border: "1px solid #e2e8f0",
        borderRadius: "9px",
        padding: "10px 13px",
        background: "#f8fafc"
    },

    searchInput: {
        border: "none",
        outline: "none",
        background: "transparent",
        fontSize: "13px",
        width: "155px"
    },

    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left"
    },

    th: {
        background: "#f8fafc",
        color: "#64748b",
        fontSize: "11px",
        letterSpacing: "1px",
        padding: "16px",
        borderBottom: "1px solid #e2e8f0"
    },

    td: {
        padding: "15px 16px",
        borderBottom: "1px solid #f1f5f9",
        fontSize: "14px"
    },

    productName: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        color: "#334155"
    },

    productIcon: {
        width: "37px",
        height: "37px",
        borderRadius: "9px",
        background: "#eef2ff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },

    quantity: {
        background: "#eff6ff",
        color: "#2563eb",
        padding: "7px 13px",
        borderRadius: "20px",
        fontWeight: "bold"
    },

    status: {
        background: "#dcfce7",
        color: "#15803d",
        padding: "7px 12px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "bold"
    },

    editBtn: {
        background: "#eff6ff",
        color: "#2563eb",
        border: "none",
        padding: "10px",
        borderRadius: "8px",
        cursor: "pointer"
    },

    deleteBtn: {
        background: "#fef2f2",
        color: "#dc2626",
        border: "none",
        padding: "10px",
        borderRadius: "8px",
        cursor: "pointer"
    },

    empty: {
        textAlign: "center",
        padding: "35px",
        color: "#94a3b8"
    },

    footerText: {
        color: "#94a3b8",
        fontSize: "12px",
        marginTop: "18px"
    }

};

export default App;
