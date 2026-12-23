
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get("/orders/my-orders/");
                setOrders(response.data);
            } catch (error) {
                console.error(
                    "My Orders Error:",
                    error.response?.data || error.message
                );

                setError(
                    error.response?.data?.detail ||
                    "Unable to load your orders. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#fcf8f3]">
                <p className="text-lg text-[#755139]">
                    Loading your orders...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#fcf8f3] px-4">
                <p className="text-red-600 mb-4">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="bg-[#755139] text-white px-6 py-3 rounded-lg"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fcf8f3] py-12 px-4">
            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl md:text-4xl font-bold text-[#3b291e] mb-2">
                    My Orders
                </h1>

                <p className="text-gray-600 mb-8">
                    View and track your Brewcart orders.
                </p>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-md p-10 text-center">
                        <h2 className="text-2xl font-semibold text-[#3b291e] mb-3">
                            No orders yet
                        </h2>

                        <p className="text-gray-600 mb-6">
                            You haven't placed any orders yet.
                        </p>

                        <Link
                            to="/shop"
                            className="inline-block bg-[#755139] text-white px-6 py-3 rounded-lg hover:bg-[#3b291e] transition"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="bg-white rounded-2xl shadow-md p-6"
                            >
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b pb-4 mb-4">

                                    <div>
                                        <h2 className="text-xl font-bold text-[#3b291e]">
                                            Order #{order.id}
                                        </h2>

                                        <p className="text-sm text-gray-500 mt-1">
                                            {new Date(order.created_at).toLocaleString()}
                                        </p>
                                    </div>

                                    <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold w-fit ${
                                        order.status === "Confirmed"
                                            ? "bg-green-100 text-green-700"
                                            : order.status === "Delivered"
                                            ? "bg-blue-100 text-blue-700"
                                            : order.status === "Cancelled"
                                            ? "bg-red-100 text-red-700"
                                            : "bg-yellow-100 text-yellow-700"
                                    }`}>
                                        {order.status}
                                    </span>
                                </div>

                                <h3 className="font-semibold text-[#3b291e] mb-3">
                                    Ordered Products
                                </h3>

                                <div className="space-y-3 mb-5">
                                    {order.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex justify-between items-center gap-4 text-sm"
                                        >
                                            <div>
                                                <p className="font-medium text-gray-800">
                                                    {item.product_name}
                                                </p>

                                                <p className="text-gray-500">
                                                    Quantity: {item.quantity}
                                                </p>
                                            </div>

                                            <p className="font-semibold text-[#3b291e]">
                                                ₹{(
                                                    Number(item.price) *
                                                    item.quantity
                                                ).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-gray-200 pt-4 mb-4">
                                    <h3 className="font-semibold text-[#3b291e] mb-2">
                                        Delivery Information
                                    </h3>

                                    <p className="text-sm text-gray-600">
                                        {order.full_name}
                                    </p>

                                    <p className="text-sm text-gray-600">
                                        {order.phone}
                                    </p>

                                    <p className="text-sm text-gray-600">
                                        {order.email}
                                    </p>

                                    <p className="text-sm text-gray-600">
                                        {order.address}, {order.city} - {order.pincode}
                                    </p>
                                </div>

                                <div className="border-t pt-4 flex justify-between items-center">
                                    <span className="font-semibold text-gray-700">
                                        Total Amount
                                    </span>

                                    <span className="text-xl font-bold text-[#755139]">
                                        ₹{Number(order.total_amount).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MyOrders;