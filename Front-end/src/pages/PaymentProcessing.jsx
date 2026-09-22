import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { getPaymentStatus } from "../features/payment/paymentService";

const PaymentProcessing = () => {

    const { bookingId } = useParams();

    const navigate = useNavigate();


useEffect(() => {

    let attempts = 0;
    const maxAttempts = 15;


    const checkPaymentStatus = async () => {
        try {

            attempts++;

            const response = await getPaymentStatus(bookingId);

            const paymentStatus = response.paymentStatus;

            if (paymentStatus === "SUCCESS") {

                navigate(
                    `/payment-success/${bookingId}`,
                    { replace: true }
                );

                return;
            }


            if (paymentStatus === "FAILED") {

                navigate(
                    `/payment-failed/${bookingId}`,
                    { replace: true }
                );

                return;
            }


            // WEBHOOK NOT UPDATED AFTER 30 SECONDS

            if (attempts >= maxAttempts) {

                clearInterval(interval);

                navigate(
                    `/payment-failed/${bookingId}`,
                    { replace: true }
                );

            }

        } catch (error) {

            console.log(
                "Payment Status Error:",
                error
            );

        }

    };

    checkPaymentStatus();


    const interval = setInterval(
        checkPaymentStatus,
        2000
    );
    return () => {
        clearInterval(interval);
    };
}, [bookingId, navigate]);


    return (

        <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6] p-4">

            <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">


                {/* LOADER */}

                <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-[#FFE2D8] border-t-[#FF5A36]" />


                <h1 className="mt-6 text-2xl font-bold text-[#1A1A1A]">

                    Confirming Your Payment

                </h1>


                <p className="mt-3 text-sm leading-6 text-[#777777]">

                    Please wait while we securely confirm your
                    payment and booking.

                </p>


                <p className="mt-4 text-xs text-[#AAAAAA]">

                    Please don't close this page.

                </p>


            </div>

        </div>

    );

};


export default PaymentProcessing;