import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import { fetchSingleBooking } from "../features/bookings/bookingSlice";
import Navbar from "../components/common/Navbar";

const BookingDetails = () => {

  const { bookingId } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    selectedBooking,
    loading,
    error
  } = useSelector(
    (state) => state.booking
  );

  useEffect(() => {

    dispatch(
      fetchSingleBooking(bookingId)
    );

  }, [dispatch, bookingId]);


  // LOADING

  if (loading) {
    return (

      <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">

        <p className="text-lg font-semibold text-[#FF5A36]">
          Loading booking details...
        </p>

      </div>

    );
  }


  // ERROR

  if (error) {
    return (

      <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">

        <div className="text-center">

          <p className="text-lg font-semibold text-red-500">
            {error}
          </p>

          <button
            onClick={() => navigate("/my-bookings")}
            className="mt-5 rounded-xl bg-[#FF5A36] px-5 py-3 font-semibold text-white"
          >
            Back to My Bookings
          </button>

        </div>

      </div>

    );
  }


  // BOOKING NOT FOUND

  if (!selectedBooking) {
    return (

      <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">

        <p className="text-lg font-semibold text-[#1A1A1A]">
          Booking not found
        </p>

      </div>

    );
  }


  const event = selectedBooking.eventId;


  return (

    <>
      <Navbar/>
      <section className="min-h-screen bg-[#FFF8F6] py-10 sm:py-14">

      <div className="mx-auto max-w-5xl px-4 sm:px-6">

        {/* HEADER */}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <p className="text-sm font-semibold uppercase tracking-wide text-[#FF5A36]">
              BOOKING DETAILS
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
              Your Event Booking
            </h1>

          </div>


          {/* STATUS */}

          <span
            className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${

              selectedBooking.status === "CONFIRMED"
                ? "bg-green-100 text-green-600"

                : selectedBooking.status === "PENDING"
                  ? "bg-yellow-100 text-yellow-600"

                  : "bg-red-100 text-red-600"

            }`}
          >

            {selectedBooking.status}

          </span>

        </div>


        <div className="grid gap-8 lg:grid-cols-2">


          {/* EVENT CARD */}

          <div className="overflow-hidden rounded-3xl bg-white shadow-sm">


            {/* EVENT IMAGE */}

            <div className="h-72 bg-[#FFF0EB]">

              {event?.imageUrl ? (

                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="h-full w-full object-cover"
                />

              ) : (

                <div className="flex h-full items-center justify-center text-8xl">
                  🎉
                </div>

              )}

            </div>


            {/* EVENT DETAILS */}

            <div className="p-6">


              <span className="text-sm font-semibold text-[#FF5A36]">

                {event?.category || "Event"}

              </span>


              <h2 className="mt-2 text-2xl font-bold text-[#1A1A1A]">

                {event?.title || "Event not available"}

              </h2>


              {/* DATE */}

              <div className="mt-6">

                <p className="text-sm text-[#8A8A8A]">
                  📅 Date & Time
                </p>

                <p className="mt-1 font-semibold text-[#1A1A1A]">

                  {event?.date
                    ? new Date(event.date).toLocaleString()
                    : "Date not available"}

                </p>

              </div>


              {/* LOCATION */}

              <div className="mt-5">

                <p className="text-sm text-[#8A8A8A]">
                  📍 Location
                </p>

                <p className="mt-1 font-semibold text-[#1A1A1A]">

                  {event?.location ||
                    "Location not available"}

                </p>

              </div>

            </div>

          </div>


          {/* BOOKING INFORMATION */}

          <div className="space-y-6">


            {/* BOOKING SUMMARY */}

            <div className="rounded-3xl bg-white p-6 shadow-sm">

              <h2 className="text-xl font-bold text-[#1A1A1A]">
                Booking Summary
              </h2>


              <div className="mt-6 space-y-5">


                {/* BOOKING ID */}

                <div>

                  <p className="text-sm text-[#8A8A8A]">
                    Booking ID
                  </p>

                  <p className="mt-1 break-all text-sm font-semibold text-[#1A1A1A]">

                    {selectedBooking._id}

                  </p>

                </div>


                {/* QUANTITY */}

                <div className="flex items-center justify-between">

                  <p className="text-sm text-[#8A8A8A]">
                    Number of Seats
                  </p>

                  <p className="font-bold text-[#1A1A1A]">

                    {selectedBooking.quantity}

                  </p>

                </div>


                {/* PRICE */}

                <div className="flex items-center justify-between">

                  <p className="text-sm text-[#8A8A8A]">
                    Price per Seat
                  </p>

                  <p className="font-bold text-[#1A1A1A]">

                    ₹{event?.price || 0}

                  </p>

                </div>


                <div className="border-t border-[#eeeeee]" />


                {/* PAID AMOUNT */}

                <div className="flex items-center justify-between">

                  <p className="text-base font-semibold text-[#1A1A1A]">
                    Total Paid
                  </p>

                  <p className="text-xl font-bold text-[#FF5A36]">

                    ₹{selectedBooking.paidAmount || 0}

                  </p>

                </div>

              </div>

            </div>


            {/* BOOKING STATUS */}

            <div className="rounded-3xl bg-white p-6 shadow-sm">

              <h2 className="text-xl font-bold text-[#1A1A1A]">
                Booking Status
              </h2>


              <div className="mt-5 flex items-center gap-4">


                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${

                    selectedBooking.status === "CONFIRMED"
                      ? "bg-green-100"

                      : selectedBooking.status === "PENDING"
                        ? "bg-yellow-100"

                        : "bg-red-100"

                  }`}
                >

                  {selectedBooking.status === "CONFIRMED"
                    ? "✓"
                    : "⏳"}

                </div>


                <div>

                  <p className="font-semibold text-[#1A1A1A]">

                    {selectedBooking.status === "CONFIRMED"
                      ? "Booking Confirmed"
                      : selectedBooking.status}

                  </p>


                  <p className="mt-1 text-sm text-[#8A8A8A]">

                    {selectedBooking.status === "CONFIRMED"
                      ? "Your booking has been successfully confirmed."
                      : "Your booking is being processed."}

                  </p>

                </div>

              </div>

            </div>


            {/* BOOKING DATE */}

            <div className="rounded-3xl bg-white p-6 shadow-sm">

              <p className="text-sm text-[#8A8A8A]">
                Booking Created On
              </p>

              <p className="mt-2 font-semibold text-[#1A1A1A]">

                {selectedBooking.createdAt
                  ? new Date(
                    selectedBooking.createdAt
                  ).toLocaleString()
                  : "Not available"}

              </p>

            </div>


            {/* EVENT DETAILS BUTTON */}

            <button
              onClick={() =>
                navigate(`/events/${event?._id}`)
              }
              className="w-full rounded-xl bg-[#FF5A36] px-5 py-3.5 font-semibold text-white transition hover:bg-[#E94A29]"
            >
              View Event Details
            </button>

          </div>

        </div>

      </div>

    </section>

    </>
  );

};

export default BookingDetails;