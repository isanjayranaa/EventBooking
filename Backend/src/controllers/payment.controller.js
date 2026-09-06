const { default: mongoose } = require("mongoose");
const bookingModel = require("../models/booking.model");
const eventModel = require("../models/events.model");
const Razorpay = require("razorpay");
const paymentModel = require("../models/payment.model");
const { sendBookingEmail } = require("../utils/nodemailer");

require("dotenv").config();

const instance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY,
    key_secret: process.env.RAZORPAY_SECRET_KEY
})


// 1. create razorpay order
const createPaymentOrder = async (req, res) => {
    try {
        const { bookingId } = req.params || {}
        const user = req.user;

        if (!mongoose.Types.ObjectId.isValid(bookingId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(bookingId);


        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "booking id is required"
            });
        }

        //booking checking

        const booking = await bookingModel.findOne({
            _id: objectId,
            userId: user._id
        }).populate("eventId");
        if (!booking) {
            return res.status(400).json({
                success: false,
                message: "booking is not found"
            })
        }

        if (booking.status !== "PENDING") {
            return res.status(400).json({
                success: false,
                message: "Payment cannot be created for this booking"
            })
        }

        const event = await eventModel.findOne(booking.eventId)

        //amount as event quantity && multiplied by 100 because razorpay uses in "paise"
        const amount = event.price * booking.quantity * 100;

        // creating Razorpay Order

        const razorpayOrder = await instance.orders.create({
            amount,
            currency: "INR",
            receipt: `${user.name.trim().replace(/\s+/g, "-")}-booking_${booking._id}`
        })
        console.log("razorpay response - ", razorpayOrder)

        const paymentDetails = await paymentModel.create({
            bookingId: objectId,
            userId: user._id,
            amount: amount / 100, // divided by 100 because i wnat to save in Rs in DB
            razorpayOrderId: razorpayOrder.id,
            status: "PENDING"
        });

        res.status(200).json({
            success: true,
            message: "Payment order created",
            paymentData: {
                orderId: razorpayOrder.id,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                key: process.env.RAZORPAY_KEY,
                bookingID: booking._id,
                paymentID: paymentDetails._id
            }
        })
    } catch (error) {
        console.log("payment create error", error)
        res.status(500).json({
            success: false,
            message: "Failed to create payment order"
        })
    }
}


// 2. verify Payment
const verifyPaymentOrder = async (req, res) => {
    const { bookingId } = req.params;
    console.log("yy", req.body)
    try {
        console.log("body", req.body);
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body || {};

        const user = req.user;

        //validation of bookingID
        if (!mongoose.Types.ObjectId.isValid(bookingId)) {

            return res.status(400).json({
                success: false,
                message: "Invalid booking id format"
            });
        }

        //payment details validation

        if (
            !razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature
        ) {

            return res.status(400).json({
                success: false,
                message: "Payment verification details are required"
            });
        }

        const booking = await bookingModel.findOne({
            userId: user._id,
            _id: bookingId
        })

        if (!booking) {

            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        //if booking status not pending 
        if (booking.status === "CONFIRMED") {

            return res.status(200).json({
                success: true,
                message: "Booking already confirmed"
            });
        }

        if (booking.status === "CANCELLED") {

            return res.status(400).json({
                success: false,
                message: "Cancelled booking cannot be paid"
            });
        }

        // find payment 
        const payment = await paymentModel.findOne({
            bookingId: booking._id,
            userId: user._id,
            razorpayOrderId: razorpay_order_id
        })

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment record not found"
            });
        }

        // payment already done 
        if (payment.status === "SUCCESS") {

            return res.status(200).json({

                success: true,

                message: "Payment already verified"
            });
        }

        // generate SIGNATURE

        const generatedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(`${orderId}|${razorpay_payment_id}`)
            .digest("hex");

        //verify signature

        if (generatedSignature !== razorpay_signature) {
            payment.status = "FAILED";

            await payment.save();
            return res.status(400).json({
                success: false,
                message: "Payment verification failed"
            });
        }

        payment.razorpayPaymentId =
            razorpay_payment_id;

        payment.razorpaySignature =
            razorpay_signature;

        payment.status = "SUCCESS";

        await payment.save();

        booking.status = "CONFIRMED";

        booking.paidAmount = payment.amount;

        await booking.save();

        const event = await eventModel.findById(
            booking.eventId
        );

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            });
        }

        if (event.availableSeats < booking.quantity) {
            return res.status(400).json({
                success: false,
                message: "Not enough seats available"
            });
        }

        event.availableSeats -= booking.quantity;
        await event.save();

        await sendBookingEmail(user.email, user.name, event.title)

        res.status(200).json({
            success: true,
            message: "Your event is booked"
        })
    } catch (error) {
        console.log("error", error);

        res.status(500).json({
            success: false,
            message: "Error while payment verification",
            payment,
            booking
        })
    }
}

module.exports = {
    createPaymentOrder,
    verifyPaymentOrder
}