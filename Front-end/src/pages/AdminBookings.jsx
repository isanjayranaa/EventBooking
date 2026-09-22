import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
    getAdminBookings,
    cancelBooking,
} from "../features/bookings/bookingSlice";

import Navbar from "../components/common/Navbar";

const AdminBookings = () => {
    const dispatch = useDispatch();

    const {
        bookings,
        loading,
        error,
    } = useSelector((state) => state.booking);

    useEffect(() => {
        dispatch(getAdminBookings());
    }, [dispatch]);

    const handleCancel = async (bookingId) => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmed) return;

        const result = await dispatch(
            cancelBooking(bookingId)
        );

        if (cancelBooking.fulfilled.match(result)) {
            toast.success(
                result.payload?.message ||
                "Booking cancelled successfully"
            );
        } else {
            toast.error(
                result.payload ||
                "Failed to cancel booking"
            );
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-[#FFF8F6] px-4 py-6 sm:px-6 lg:px-8">

                <div className="mx-auto max-w-7xl">

                    {/* HEADER */}

                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-[#1A1A1A] sm:text-3xl">
                            Bookings
                        </h1>

                        <p className="mt-2 text-sm text-gray-500 sm:text-base">
                            Manage all event bookings from here.
                        </p>
                    </div>


                    {/* ERROR */}

                    {error && (
                        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}


                    {/* LOADING */}

                    {loading && bookings.length === 0 && (
                        <div className="flex min-h-[300px] items-center justify-center">
                            <div className="text-gray-500">
                                Loading bookings...
                            </div>
                        </div>
                    )}


                    {/* EMPTY */}

                    {!loading && bookings.length === 0 && (
                        <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">

                            <div className="mb-4 text-5xl">
                                📋
                            </div>

                            <h2 className="text-xl font-semibold text-[#1A1A1A]">
                                No bookings yet
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                User bookings will appear here.
                            </p>

                        </div>
                    )}


                    {/* DESKTOP */}

                    {bookings.length > 0 && (
                        <div className="hidden overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:block">

                            <div className="overflow-x-auto">

                                <table className="w-full">

                                    <thead className="border-b bg-gray-50">

                                        <tr>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                                User
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                                Event
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                                Seats
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                                Amount
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                                Status
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody className="divide-y divide-gray-100">

                                        {bookings.map((booking) => (

                                            <tr
                                                key={booking._id}
                                                className="transition hover:bg-gray-50"
                                            >

                                                {/* USER */}

                                                <td className="px-6 py-5">

                                                    <p className="font-medium text-[#1A1A1A]">
                                                        {booking.userId?.name}
                                                    </p>

                                                    <p className="mt-1 text-sm text-gray-500">
                                                        {booking.userId?.email}
                                                    </p>

                                                </td>


                                                {/* EVENT */}

                                                <td className="px-6 py-5">

                                                    <p className="font-medium text-[#1A1A1A]">
                                                        {booking.eventId?.title}
                                                    </p>

                                                    <p className="mt-1 text-sm text-gray-500">
                                                        {booking.eventId?.location}
                                                    </p>

                                                </td>


                                                {/* SEATS */}

                                                <td className="px-6 py-5 font-medium">
                                                    {booking.quantity}
                                                </td>


                                                {/* AMOUNT */}

                                                <td className="px-6 py-5 font-medium">
                                                    ₹{booking.paidAmount || 0}
                                                </td>


                                                {/* STATUS */}

                                                <td className="px-6 py-5">

                                                    <StatusBadge
                                                        status={booking.status}
                                                    />

                                                </td>


                                                {/* ACTION */}

                                                <td className="px-6 py-5">

                                                    {booking.status !== "CANCELLED" ? (

                                                        <button
                                                            onClick={() =>
                                                                handleCancel(
                                                                    booking._id
                                                                )
                                                            }
                                                            disabled={loading}
                                                            className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                                        >
                                                            Cancel
                                                        </button>

                                                    ) : (

                                                        <span className="text-sm text-gray-400">
                                                            Cancelled
                                                        </span>

                                                    )}

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>
                    )}


                    {/* MOBILE / TABLET */}

                    {bookings.length > 0 && (
                        <div className="space-y-4 lg:hidden">

                            {bookings.map((booking) => (

                                <div
                                    key={booking._id}
                                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                                >

                                    {/* TOP */}

                                    <div className="flex items-start justify-between gap-4">

                                        <div className="min-w-0">

                                            <h3 className="truncate text-lg font-semibold text-[#1A1A1A]">
                                                {booking.eventId?.title}
                                            </h3>

                                            <p className="mt-1 text-sm text-gray-500">
                                                {booking.eventId?.location}
                                            </p>

                                        </div>

                                        <StatusBadge
                                            status={booking.status}
                                        />

                                    </div>


                                    <div className="my-4 border-t border-gray-100" />


                                    {/* DETAILS */}

                                    <div className="space-y-2 text-sm">

                                        {/* USER */}

                                        <p>
                                            <span className="text-gray-500">
                                                User:
                                            </span>{" "}

                                            <span className="font-medium">
                                                {booking.userId?.name}
                                            </span>
                                        </p>


                                        {/* EMAIL */}

                                        <p className="break-all">

                                            <span className="text-gray-500">
                                                Email:
                                            </span>{" "}

                                            {booking.userId?.email}

                                        </p>


                                        {/* SEATS */}

                                        <p>

                                            <span className="text-gray-500">
                                                Seats:
                                            </span>{" "}

                                            {booking.quantity}

                                        </p>


                                        {/* PAID */}

                                        <p>

                                            <span className="text-gray-500">
                                                Paid:
                                            </span>{" "}

                                            ₹{booking.paidAmount || 0}

                                        </p>

                                    </div>


                                    {/* CANCEL */}

                                    {booking.status !== "CANCELLED" && (

                                        <button
                                            onClick={() =>
                                                handleCancel(
                                                    booking._id
                                                )
                                            }
                                            disabled={loading}
                                            className="mt-5 w-full rounded-xl bg-red-50 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                                        >
                                            Cancel Booking
                                        </button>

                                    )}

                                </div>

                            ))}

                        </div>
                    )}

                </div>

            </div>
        </>
    );
};


const StatusBadge = ({ status }) => {

    const statusStyle = {

        PENDING:
            "bg-yellow-50 text-yellow-700",

        CONFIRMED:
            "bg-green-50 text-green-700",

        CANCELLED:
            "bg-red-50 text-red-700",

    };


    return (

        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                statusStyle[status] ||
                "bg-gray-100 text-gray-600"
            }`}
        >
            {status}
        </span>

    );

};


export default AdminBookings;