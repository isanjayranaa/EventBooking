import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { createPaymentOrder } from "../features/payment/paymentService";

const Payment = () => {

    const navigate = useNavigate();
    const { bookingId } = useParams();


    const handleCreateOrder = async () => {

        try {

            const response = await createPaymentOrder(bookingId);

            toast.success(
                response.message || "Payment order created"
            );
            const { amount, currency, key, orderId, paymentId, name } = response.paymentData;
            const options = {
                key,
                amount,
                currency,
                name,
                order_id: orderId,
                "theme": {
                    "color": "#3399cc"
                },
                handler: function () {

                    toast.success(
                        "Payment received. Confirming your booking..."
                    );
                     navigate(`/payment-processing/${bookingId}`);

                },
            }
            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {

            console.log(
                "Payment Order Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to create payment order"
            );

        }

    };


    return (

        <div className="min-h-screen bg-[#FFF8F6] flex items-center justify-center p-4">

            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">

                <h1 className="text-2xl font-bold text-[#1A1A1A]">
                    Complete Your Payment
                </h1>


                <p className="mt-2 text-gray-500">
                    Click below to proceed with your payment.
                </p>


                <button
                    onClick={handleCreateOrder}
                    className="mt-6 w-full rounded-xl bg-[#FF5A36] px-5 py-3 font-semibold text-white hover:bg-[#E94A29]"
                >
                    Proceed to Payment
                </button>
                <Link
                    to={`/events`}
                    className="block w-full rounded-xl py-3 text-center text-sm font-semibold text-[#666666] transition hover:bg-[#FFF8F6]"
                >
                    ← Back to Event
                </Link>

            </div>

        </div>

    );

};

export default Payment;