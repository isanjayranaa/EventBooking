const express = require("express");
const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware");
const { requestBookingOtp, verifyBookingOtp, createBooking, myBookings, bookingById, adminBookings, approveBooking, cancelBooking } = require("../controllers/booking.controller");
const bookingRoutes = express.Router();

bookingRoutes.post("/request-otp/:eventId",authMiddleware,requestBookingOtp);
bookingRoutes.post("/verify-otp/:eventId",authMiddleware,verifyBookingOtp);
bookingRoutes.post("/create/:eventId",authMiddleware,createBooking);

bookingRoutes.get("/my-bookings",authMiddleware,myBookings);


//Admin Ke liye


bookingRoutes.get(
    "/admin/all",
    authMiddleware,
    adminMiddleware,
    adminBookings
);


bookingRoutes.patch(
    "/admin/cancel/:bookingId",
    authMiddleware,
    adminMiddleware,
    cancelBooking
);

bookingRoutes.get("/:bookingId",authMiddleware,bookingById);

module.exports = bookingRoutes;