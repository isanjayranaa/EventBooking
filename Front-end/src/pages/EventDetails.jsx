import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";


import { getSingleEvent } from "../features/events/eventSlice";
import {
  requestOtp,
  resetBookingState,
  fetchMyBookings
} from "../features/bookings/bookingSlice";

const EventDetails = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  

  // BOOKING STATE
  const {
    loading: bookingLoading,
    otpSent,
    error: bookingError,
    myBookings,
  } = useSelector((state) => state.booking);

  // EVENT STATE
  const {
    selectedEvent,
    loading,
    error,
  } = useSelector((state) => state.events);

  // AUTH STATE
  const {
    isAuthenticated,
    authLoading,
    error: authError,
  } = useSelector((state) => state.auth);

  // GET EVENT DETAILS
  // GET EVENT DETAILS
  useEffect(() => {
    dispatch(getSingleEvent(id));
  }, [dispatch, id]);

  useEffect(() => {
    // Clear previous event booking data
    dispatch(resetBookingState());

    return () => {
      // Clear booking data when leaving this event
      dispatch(resetBookingState());
    };
  }, [dispatch, id]);


  // HANDLE BOOKING
  const handleBookEvent = async () => {

    if (!isAuthenticated) {

      toast.error(authError || "Please login first!");

      setTimeout(() => {
        navigate("/login");
      }, 1000);

      return;
    }


    const result = await dispatch(requestOtp({
      eventId: id,
      quantity: Number(quantity)
    }));


    if (requestOtp.fulfilled.match(result)) {

      toast.success(
        result.payload.message ||
        "OTP sent successfully!"
      );

      navigate(`/verify-booking-otp/${id}`, {
        state: {
          quantity: quantity
        }
      });
    }


    if (requestOtp.rejected.match(result)) {

      toast.error(
        result.payload ||
        "Failed to send OTP"
      );

    }

  };

  useEffect(() => {
    dispatch(getSingleEvent(id));
  }, [dispatch, id]);


  useEffect(() => {
    if (bookingError) {
      toast.error(bookingError);
    }
  }, [bookingError]);

  


  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">
        <p className="text-lg font-semibold text-[#FF5A36]">
          Loading event details...
        </p>
      </div>
    );
  }


  // ERROR
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">
        <p className="text-lg font-semibold text-red-500">
          {error}
        </p>
      </div>
    );
  }


  // EVENT NOT FOUND
  if (!selectedEvent) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">
        <p className="text-lg font-semibold text-[#1A1A1A]">
          Event not found.
        </p>
      </div>
    );
  }


  // EVENT DATA
  const {
    title,
    description,
    date,
    price,
    location,
    category,
    totalSeats,
    availableSeats,
    imageUrl,
  } = selectedEvent;

  const isBooked = myBookings?.some(
  (booking) =>
    booking.eventId?._id === id &&
    booking.status === "CONFIRMED"
);

  return (
    <section className="min-h-screen bg-[#FFF8F6] py-10 sm:py-14">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">

          {/* EVENT IMAGE */}
          <div className="overflow-hidden rounded-3xl bg-[#FFF0EB] shadow-xl">

            {imageUrl ? (
              <img
                src={imageUrl.url}
                alt={title}
                className="h-[350px] w-full object-cover sm:h-[450px]"
              />
            ) : (
              <div className="flex h-[350px] items-center justify-center bg-gradient-to-br from-[#FF5A36] to-[#FF8A65] text-8xl sm:h-[450px]">
                🎉
              </div>
            )}

          </div>


          {/* EVENT INFORMATION */}
          <div>

            {/* CATEGORY */}
            <span className="inline-flex rounded-full bg-[#FFF0EB] px-4 py-2 text-sm font-semibold text-[#FF5A36]">
              {category || "Event"}
            </span>


            {/* TITLE */}
            <h1 className="mt-5 text-3xl font-bold leading-tight text-[#1A1A1A] sm:text-5xl">
              {title}
            </h1>


            {/* DESCRIPTION */}
            <p className="mt-6 text-base leading-8 text-[#666666] sm:text-lg">
              {description}
            </p>


            <div className="mt-8 space-y-4">

              {/* DATE */}
              <div className="rounded-xl bg-white p-4 shadow-sm">

                <p className="text-sm text-[#8A8A8A]">
                  📅 Date & Time
                </p>

                <p className="mt-1 font-semibold text-[#1A1A1A]">
                  {date
                    ? new Date(date).toLocaleString()
                    : "Date not available"}
                </p>

              </div>


              {/* LOCATION */}
              <div className="rounded-xl bg-white p-4 shadow-sm">

                <p className="text-sm text-[#8A8A8A]">
                  📍 Location
                </p>

                <p className="mt-1 font-semibold text-[#1A1A1A]">
                  {location || "Location not available"}
                </p>

              </div>


              {/* AVAILABLE SEATS */}
              {/* AVAILABLE SEATS & PRICE */}
              <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">

                {/* AVAILABLE SEATS */}
                <div>
                  <p className="text-sm text-[#8A8A8A]">
                    🎟️ Available Seats
                  </p>

                  <p className="mt-1 font-semibold text-[#1A1A1A]">
                    {availableSeats} / {totalSeats} Seats Available
                  </p>
                </div>


                {/* PRICE */}
                <div className="sm:text-right">
                  <p className="text-sm text-[#8A8A8A]">
                    ₹ Price
                  </p>

                  <p className="mt-1 font-semibold text-[#1A1A1A]">
                    ₹{price} INR
                  </p>
                </div>

              </div>


              {/* BOOKING SECTION */}
   {isBooked ? (

  <div className="mt-5">

    <div className="rounded-xl bg-green-50 p-4 text-center">

      <p className="text-lg font-bold text-green-600">
        ✓ Event Already Booked
      </p>

      <p className="mt-1 text-sm text-green-600">
        You have already booked your seat for this event.
      </p>

    </div>

    <button
      disabled
      className="mt-5 w-full cursor-not-allowed rounded-xl bg-green-500 px-5 py-3.5 font-semibold text-white"
    >
      ✓ Booked
    </button>

  </div>

) : (

  <>

    {/* SELECT SEAT QUANTITY */}

    <div className="mt-5">

      <label className="text-sm font-medium text-[#1A1A1A]">
        Number of Seats
      </label>

      <input
        type="number"
        min="1"
        max={availableSeats}
        value={quantity}
        onChange={(e) => {
          if (e.target.value === "") {
            setQuantity("");
            return;
          }

          setQuantity(Number(e.target.value));
        }}
        className="mt-2 w-full rounded-xl border border-[#E5E5E5] px-4 py-3 outline-none focus:border-[#FF5A36]"
      />

    </div>


    <button
      onClick={handleBookEvent}
      disabled={availableSeats === 0 || bookingLoading}
      className={
        availableSeats > 0
          ? "mt-5 w-full rounded-xl bg-[#FF5A36] px-5 py-3.5 font-semibold text-white transition hover:bg-[#E94A29]"
          : "mt-5 w-full cursor-not-allowed rounded-xl bg-gray-400 px-5 py-3.5 font-semibold text-white"
      }
    >
      {bookingLoading
        ? "Sending OTP..."
        : availableSeats > 0
          ? "Book Your Seat"
          : "Booking Closed"}
    </button>

  </>

)}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default EventDetails;
