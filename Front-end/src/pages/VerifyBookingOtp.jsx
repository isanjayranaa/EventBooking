import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
  verifyOtp,
  createBooking,
  resetBookingState,
} from "../features/bookings/bookingSlice";

const VerifyBookingOtp = () => {
  const { eventId } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [otp, setOtp] = useState("");

  const { loading } = useSelector((state) => state.booking);

  const quantity = location.state?.quantity;
  console.log("quantity ", quantity)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otp) {
      toast.error("Please enter OTP");
      return;
    }

    if (otp.length !== 6) {
      toast.error("OTP must be 6 digits");
      return;
    }

    const result = await dispatch(
      verifyOtp({
        eventId,
        otp,
      })
    );

    if (verifyOtp.fulfilled.match(result)) {

      toast.success(
        result.payload.message ||
        "OTP verified successfully!"
      );

      // CREATE BOOKING AFTER OTP VERIFICATION
      const bookingResult = await dispatch(
        createBooking({
          eventId,
          quantity,
        })
      );

      if (createBooking.fulfilled.match(bookingResult)) {

        const bookingId =
          bookingResult.payload.booking?._id;
     
        if (!bookingId) {
          toast.error("Booking ID not received");
          return;
        }

        dispatch(resetBookingState());

        navigate(`/payment/${bookingId}`);

      }


      if (createBooking.rejected.match(bookingResult)) {

        toast.error(
          bookingResult.payload ||
          "Failed to create booking"
        );

      }

    }

    if (verifyOtp.rejected.match(result)) {
      toast.error(
        result.payload ||
        "OTP verification failed"
      );
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FFF8F6] px-4 py-10">

      {/* BACKGROUND DESIGN */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#FFE2D8] blur-3xl opacity-70" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#FFD6CA] blur-3xl opacity-60" />

      {/* MAIN CARD */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* TOP SECTION */}
        <div className="bg-gradient-to-r from-[#FF5A36] to-[#FF805F] px-6 py-10 text-center text-white">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 text-4xl backdrop-blur-sm">
            🔐
          </div>

          <h1 className="mt-5 text-3xl font-bold">
            Verify Your Booking
          </h1>

          <p className="mt-2 text-sm text-white/80">
            One last step to secure your event seat
          </p>

        </div>


        {/* FORM SECTION */}
        <div className="p-6 sm:p-10">

          {/* INFO */}
          <div className="rounded-2xl bg-[#FFF8F6] p-4">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFE2D8] text-xl">
                📧
              </div>

              <div>
                <p className="font-semibold text-[#1A1A1A]">
                  Check your email
                </p>

                <p className="mt-1 text-xs text-[#8A8A8A]">
                  We sent a 6-digit verification code
                </p>
              </div>

            </div>

          </div>


          <form
            onSubmit={handleSubmit}
            className="mt-8"
          >

            <label className="text-sm font-semibold text-[#1A1A1A]">
              Enter Verification Code
            </label>


            <input
              type="text"
              value={otp}
              onChange={(e) =>
                setOtp(
                  e.target.value.replace(/\D/g, "")
                )
              }
              maxLength="6"
              placeholder="000000"
              className="mt-3 w-full rounded-2xl border-2 border-[#FFE2D8] bg-[#FFFDFC] px-5 py-4 text-center text-2xl font-bold tracking-[12px] text-[#1A1A1A] outline-none transition focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FFE2D8]"
            />


            <p className="mt-3 text-center text-xs text-[#8A8A8A]">
              Enter the 6-digit code sent to your email
            </p>


            {/* VERIFY BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="mt-7 w-full rounded-2xl bg-[#FF5A36] px-5 py-4 font-semibold text-white shadow-lg transition hover:bg-[#E94A29] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Verifying your OTP..."
                : "Verify & Continue →"}
            </button>

          </form>


          {/* DIVIDER */}
          <div className="my-7 flex items-center gap-4">

            <div className="h-px flex-1 bg-gray-200" />

            <span className="text-xs text-[#8A8A8A]">
              Secure Verification
            </span>

            <div className="h-px flex-1 bg-gray-200" />

          </div>


          {/* BACK BUTTON */}
          <button
            onClick={() => {
              dispatch(resetBookingState());
              navigate(-1);
            }}
            className="w-full rounded-xl py-3 text-sm font-semibold text-[#666666] transition hover:bg-[#FFF8F6]"
          >
            ← Back to Event
          </button>

        </div>

      </div>

    </section>
  );
};

export default VerifyBookingOtp;