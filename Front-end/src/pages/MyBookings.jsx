import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { fetchMyBookings } from "../features/bookings/bookingSlice";

const MyBookings = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    myBookings,
    loading,
    error
  } = useSelector(
    (state) => state.booking
  );


  useEffect(() => {

    dispatch(fetchMyBookings());

  }, [dispatch]);


  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">

        <p className="text-lg font-semibold text-[#FF5A36]">
          Loading your bookings...
        </p>

      </div>
    );
  }


  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">

        <p className="text-lg font-semibold text-red-500">
          {error}
        </p>

      </div>
    );
  }


  return (

    <section className="min-h-screen bg-[#FFF8F6] py-10 sm:py-14">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">


        {/* HEADER */}

        <div className="mb-10">

          <p className="text-sm font-semibold text-[#FF5A36]">
            YOUR EVENTS
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
            My Bookings
          </h1>

          <p className="mt-3 text-[#666666]">
            Manage and view all your event bookings in one place.
          </p>

        </div>


        {/* EMPTY BOOKINGS */}

        {myBookings.length === 0 ? (

          <div className="rounded-3xl bg-white p-10 text-center shadow-sm">

            <div className="text-6xl">
              🎟️
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#1A1A1A]">
              No bookings yet
            </h2>

            <p className="mt-3 text-[#777777]">
              You haven't booked any events yet.
            </p>

            <button
              onClick={() => navigate("/events")}
              className="mt-6 rounded-xl bg-[#FF5A36] px-6 py-3 font-semibold text-white transition hover:bg-[#E94A29]"
            >
              Explore Events
            </button>

          </div>

        ) : (

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">


            {myBookings.map((booking) => {

              const event = booking.eventId;

              return (

                <div
                  key={booking._id}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >


                  {/* EVENT IMAGE */}

                  <div className="relative h-48 overflow-hidden bg-[#FFF0EB]">

                    {event?.imageUrl ? (

                      <img
                        src={event?.imageUrl?.url}
                        alt={event.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                    ) : (

                      <div className="flex h-full items-center justify-center text-6xl">
                        🎉
                      </div>

                    )}


                    {/* BOOKING STATUS */}

                    <span
                      className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
                        booking.status === "CONFIRMED"
                          ? "bg-green-100 text-green-600"
                          : booking.status === "PENDING"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {booking.status}
                    </span>

                  </div>


                  {/* BOOKING CONTENT */}

                  <div className="p-5">


                    {/* CATEGORY */}

                    <span className="text-sm font-semibold text-[#FF5A36]">

                      {event?.category || "Event"}

                    </span>


                    {/* EVENT TITLE */}

                    <h2 className="mt-2 text-xl font-bold text-[#1A1A1A]">

                      {event?.title || "Event not available"}

                    </h2>


                    {/* DATE */}

                    <div className="mt-5">

                      <p className="text-sm text-[#8A8A8A]">
                        📅 Date & Time
                      </p>

                      <p className="mt-1 text-sm font-medium text-[#1A1A1A]">

                        {event?.date
                          ? new Date(event.date).toLocaleString()
                          : "Date not available"}

                      </p>

                    </div>


                    {/* LOCATION */}

                    <div className="mt-4">

                      <p className="text-sm text-[#8A8A8A]">
                        📍 Location
                      </p>

                      <p className="mt-1 text-sm font-medium text-[#1A1A1A]">

                        {event?.location || "Location not available"}

                      </p>

                    </div>


                    {/* BOOKING INFO */}

                    <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-[#FFF8F6] p-4">


                      <div>

                        <p className="text-xs text-[#8A8A8A]">
                          Seats
                        </p>

                        <p className="mt-1 font-bold text-[#1A1A1A]">

                          {booking.quantity}

                        </p>

                      </div>


                      <div>

                        <p className="text-xs text-[#8A8A8A]">
                          Paid Amount
                        </p>

                        <p className="mt-1 font-bold text-[#FF5A36]">

                          ₹{booking.paidAmount || 0}

                        </p>
                      </div>
                    </div>


                    {/* VIEW DETAILS BUTTON */}

                    <button
                      onClick={() =>
                        navigate(`/my-bookings/${booking._id}`)
                      }
                      className="mt-5 w-full rounded-xl border border-[#FF5A36] px-5 py-3 font-semibold text-[#FF5A36] transition hover:bg-[#FF5A36] hover:text-white"
                    >
                      View Booking Details
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>

  );

};

export default MyBookings;