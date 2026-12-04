
import { useState } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import axios from "axios";

function Payment( { onPaymentSuccess }) {
    const { orderId } = useParams();
    const location = useLocation();

    const order = location.state?.order;

    const [paymentMethod, setPaymentMethod] = useState("UPI");
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [paymentDetails, setPaymentDetails] = useState(null);

    const handlePayment = async (result) => {
        setIsProcessing(true);
        setErrorMessage("");

        try {
            const response = await axios.post(
                `http://127.0.0.1:8000/api/orders/${orderId}/simulate-payment/`,
                {
                    payment_method: paymentMethod,
                    result: result,
                }
            );

            setPaymentDetails(response.data.payment);
            setPaymentStatus(response.data.payment.status);

            if (response.data.payment.status === "Success") {
                onPaymentSuccess();
            }

        } catch (error) {
            console.error(
                "Payment Error:",
                error.response?.data || error.message
            );

            setErrorMessage(
                error.response?.data?.error ||
                "Unable to process payment. Please try again."
            );

        } finally {
            setIsProcessing(false);
        }
    };

    if (!order) {
        return (
            <div className="min-h-screen bg-[#fcf8f3] flex flex-col items-center justify-center px-4">
                <h1 className="text-2xl font-bold text-[#3b291e] mb-4">
                    Order details unavailable
                </h1>

                <p className="text-gray-600 mb-6">
                    Please return to checkout and place your order again.
                </p>

                <Link
                    to="/shop"
                    className="bg-[#755139] text-white px-6 py-3 rounded-lg"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    if (paymentStatus === "Success") {
        return (
            <div className="min-h-screen bg-[#fcf8f3] flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-lg p-8 max-w-lg w-full text-center">

                    <div className="text-6xl mb-4">🎉</div>

                    <h1 className="text-3xl font-bold text-green-700 mb-3">
                        Payment Successful!
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Your BrewCart order has been confirmed.
                    </p>

                    <div className="bg-gray-50 rounded-lg p-5 text-left space-y-3 mb-6">
                        <p>
                            <strong>Order ID:</strong> #{orderId}
                        </p>

                        <p>
                            <strong>Amount:</strong> ₹{paymentDetails.amount}
                        </p>

                        <p>
                            <strong>Payment Method:</strong> {paymentDetails.payment_method}
                        </p>

                        <p>
                            <strong>Transaction ID:</strong> {paymentDetails.transaction_id}
                        </p>

                        <p>
                            <strong>Status:</strong>{" "}
                            <span className="text-green-700 font-semibold">
                                {paymentDetails.status}
                            </span>
                        </p>
                    </div>

                    <Link
                        to="/shop"
                        className="inline-block bg-[#755139] text-white px-6 py-3 rounded-lg hover:bg-[#3b291e] transition"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fcf8f3] py-12 px-4">
            <div className="max-w-2xl mx-auto">

                <h1 className="text-3xl font-bold text-[#3b291e] mb-2">
                    Demo Payment
                </h1>

                <p className="text-gray-600 mb-8">
                    Complete your BrewCart order using our simulated payment system.
                    No real money will be charged.
                </p>

                <div className="bg-white rounded-2xl shadow-md p-6 mb-6">

                    <h2 className="text-xl font-semibold text-[#3b291e] mb-4">
                        Order Summary
                    </h2>

                    <div className="flex justify-between mb-3">
                        <span>Order ID</span>
                        <strong>#{orderId}</strong>
                    </div>

                    <div className="flex justify-between text-xl font-bold text-[#3b291e] border-t pt-4">
                        <span>Total Amount</span>
                        <span>₹{order.total_amount}</span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-md p-6">

                    <h2 className="text-xl font-semibold text-[#3b291e] mb-5">
                        Select Payment Method
                    </h2>

                    <div className="grid grid-cols-2 gap-4 mb-6">

                        <button
                            type="button"
                            onClick={() => setPaymentMethod("UPI")}
                            className={`border rounded-lg p-4 font-semibold transition ${
                                paymentMethod === "UPI"
                                    ? "border-[#755139] bg-[#f5eee8] text-[#755139]"
                                    : "border-gray-300 text-gray-600"
                            }`}
                        >
                            📱 UPI
                        </button>

                        <button
                            type="button"
                            onClick={() => setPaymentMethod("Card")}
                            className={`border rounded-lg p-4 font-semibold transition ${
                                paymentMethod === "Card"
                                    ? "border-[#755139] bg-[#f5eee8] text-[#755139]"
                                    : "border-gray-300 text-gray-600"
                            }`}
                        >
                            💳 Card
                        </button>

                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                        <p className="text-sm text-yellow-800">
                            This is a demo payment environment. Do not enter
                            actual card details, UPI IDs or PINs.
                        </p>
                    </div>

                    {paymentStatus === "Failed" && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-5">
                            <p className="font-semibold text-red-700">
                                Payment Failed!
                            </p>
                            <p className="text-sm text-red-600">
                                Your order is still awaiting payment.
                                You can retry below.
                            </p>
                        </div>
                    )}

                    {errorMessage && (
                        <p className="text-red-600 text-sm mb-4">
                            {errorMessage}
                        </p>
                    )}

                    <div className="space-y-3">

                        <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handlePayment("Success")}
                            className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition disabled:opacity-60"
                        >
                            {isProcessing
                                ? "Processing..."
                                : "Simulate Successful Payment"}
                        </button>

                        <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handlePayment("Failed")}
                            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-60"
                        >
                            Simulate Failed Payment
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default Payment;
