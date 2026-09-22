import { Link, useParams } from "react-router-dom";

const PaymentResult = ({ status }) => {

    const { bookingId } = useParams();

    const isSuccess = status === "SUCCESS";


    return (

        <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6] p-4">

            <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-lg sm:p-10">


                {/* RESULT ICON */}

                <div
                    className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-4xl ${
                        isSuccess
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                    }`}
                >

                    {isSuccess ? "✓" : "✕"}

                </div>


                {/* TITLE */}

                <h1 className="mt-6 text-3xl font-bold text-[#1A1A1A]">

                    {isSuccess
                        ? "Payment Successful!"
                        : "Payment Failed"}

                </h1>


                {/* DESCRIPTION */}

                <p className="mt-3 leading-7 text-[#777777]">

                    {isSuccess
                        ? "Your payment has been successfully confirmed. Your event booking is now confirmed."
                        : "We couldn't confirm your payment. Don't worry, you can try your payment again."}

                </p>


                {/* BOOKING INFO */}

                <div className="mt-8 rounded-2xl bg-[#FFF8F6] p-5 text-left">

                    <p className="text-sm text-[#8A8A8A]">
                        Booking ID
                    </p>

                    <p className="mt-2 break-all font-semibold text-[#1A1A1A]">
                        {bookingId}
                    </p>


                    <div className="my-4 border-t border-[#EEEEEE]" />


                    <p className="text-sm text-[#8A8A8A]">

                        {isSuccess
                            ? "Booking Status"
                            : "Payment Status"}

                    </p>


                    <p
                        className={`mt-2 font-semibold ${
                            isSuccess
                                ? "text-green-600"
                                : "text-red-600"
                        }`}
                    >

                        {isSuccess
                            ? "✓ CONFIRMED"
                            : "✕ FAILED"}

                    </p>

                </div>


                {/* BUTTONS */}

                <div className="mt-8 space-y-3">


                    {isSuccess ? (

                        <>
                            <Link
                                to={`/my-bookings/${bookingId}`}
                                className="block w-full rounded-xl bg-[#FF5A36] px-5 py-3.5 font-semibold text-white transition hover:bg-[#E94A29]"
                            >
                                View Booking Details
                            </Link>


                            <Link
                                to="/my-bookings"
                                className="block w-full rounded-xl border border-[#FFE2D8] px-5 py-3.5 font-semibold text-[#555555]"
                            >
                                View My Bookings
                            </Link>
                        </>

                    ) : (

                        <>
                            <Link
                                to={`/payment/${bookingId}`}
                                className="block w-full rounded-xl bg-[#FF5A36] px-5 py-3.5 font-semibold text-white transition hover:bg-[#E94A29]"
                            >
                                Try Payment Again
                            </Link>


                            <Link
                                to={`/booking/${bookingId}`}
                                className="block w-full rounded-xl border border-[#FFE2D8] px-5 py-3.5 font-semibold text-[#555555]"
                            >
                                View Booking Details
                            </Link>
                        </>

                    )}


                    <Link
                        to="/events"
                        className="block w-full rounded-xl px-5 py-3 text-sm font-semibold text-[#777777] transition hover:bg-[#FFF8F6]"
                    >
                        {isSuccess
                            ? "Explore More Events"
                            : "← Back to Events"}
                    </Link>

                </div>


                {isSuccess && (

                    <p className="mt-6 text-xs text-[#AAAAAA]">
                        A booking confirmation has been sent to your email.
                    </p>

                )}

            </div>

        </div>

    );

};

export default PaymentResult;