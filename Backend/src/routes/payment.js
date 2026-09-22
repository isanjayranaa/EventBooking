const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");
const { createPaymentOrder, razorpayWebhook, getPaymentStatus } = require("../controllers/payment.controller");

const paymentRoutes = express.Router();

paymentRoutes.post("/create-order/:bookingId",authMiddleware,createPaymentOrder);
paymentRoutes.post("/webhook",express.raw({ type: "application/json" }),razorpayWebhook)
paymentRoutes.get("/status/:bookingId",authMiddleware,getPaymentStatus);

module.exports = paymentRoutes;