const { default: mongoose } = require("mongoose");
const bookingModel = require("../models/booking.model");
const eventModel = require("../models/events.model");
const Razorpay = require("razorpay");
const paymentModel = require("../models/payment.model");
const { sendBookingEmail } = require("../utils/nodemailer");
const crypto = require("crypto")

const { validateWebhookSignature } = require('razorpay/dist/utils/razorpay-utils');
const { availableMemory } = require("process");
const userModel = require("../models/user.model");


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

        // if (booking.status === "PENDING") {
        //     return res.status(409).json({
        //         success: false,
        //         message: "Payment process is already created"
        //     })
        // }

        if (booking.status !== "PENDING") {
            return res.status(400).json({
                success: false,
                message: "Payment cannot be created for this booking"
            })
        }



        const event = await eventModel.findById(booking.eventId)

        //amount as event quantity && multiplied by 100 because razorpay uses in "paise"
        const amount = event.price * booking.quantity * 100;

        // creating Razorpay Order

        const isExistPayment = await paymentModel.findOne({
            bookingId: booking._id,
            userId: user._id,
            status: "PENDING"
        })

        if (isExistPayment) {
            return res.status(200).json({
                success: true,
                message: "Payment order already exists",
                paymentData: {
                    orderId: isExistPayment.razorpayOrderId,
                    amount: isExistPayment.amount,
                    currency: "INR",
                    key: process.env.RAZORPAY_KEY,
                    paymentId: isExistPayment._id,
                    bookingId: booking._id,
                    name: user.name
                }
            })
        }
        const razorpayOrder = await instance.orders.create({
            amount,
            currency: "INR",
            receipt: `${user.name.trim().replace(/\s+/g, "-")}-booking_${booking._id}`
        })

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
        res.status(500).json({
            success: false,
            message: "Failed to create payment order"
        })
    }
}


// 2. verify Payment locally
// const verifyPaymentOrder = async (req, res) => {
//     const { bookingId } = req.params;
//     try {
//         const {
//             razorpay_order_id,
//             razorpay_payment_id,
//             razorpay_signature
//         } = req.body || {};

//         const user = req.user;

//         // Validate booking ID
//         if (!mongoose.Types.ObjectId.isValid(bookingId)) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid booking id format"
//             });
//         }

//         // Validate payment details
//         if (
//             !razorpay_order_id ||
//             !razorpay_payment_id ||
//             !razorpay_signature
//         ) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Payment verification details are required"
//             });
//         }

//         const booking = await bookingModel.findOne({
//             userId: user._id,
//             _id: bookingId
//         });

//         if (!booking) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Booking not found"
//             });
//         }

//         // Check booking status
//         if (booking.status === "CONFIRMED") {
//             return res.status(200).json({
//                 success: true,
//                 message: "Booking already confirmed"
//             });
//         }

//         if (booking.status === "CANCELLED") {
//             return res.status(400).json({
//                 success: false,
//                 message: "Cancelled booking cannot be paid"
//             });
//         }

//         const event = await eventModel.findById(
//             booking.eventId
//         );

//         if (!event) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Event not found"
//             });
//         }

//         if (event.availableSeats < booking.quantity) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Not enough seats available"
//             });
//         }

//         // Find payment
//         const payment = await paymentModel.findOne({
//             bookingId: booking._id,
//             userId: user._id,
//             razorpayOrderId: razorpay_order_id
//         });

//         if (!payment) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Payment record not found"
//             });
//         }

//         // Payment already verified
//         if (payment.status === "SUCCESS") {
//             return res.status(200).json({
//                 success: true,
//                 message: "Payment already verified"
//             });
//         }

//         // Generate signature
//         const generatedSignature = crypto
//             .createHmac(
//                 "sha256",
//                 process.env.RAZORPAY_SECRET_KEY
//             )
//             .update(
//                 `${razorpay_order_id}|${razorpay_payment_id}`
//             )
//             .digest("hex");

//         // Verify signature
//         if (generatedSignature !== razorpay_signature) {
//             payment.status = "FAILED";

//             await payment.save();

//             return res.status(400).json({
//                 success: false,
//                 message: "Payment verification failed"
//             });
//         }

//         payment.razorpayPaymentId =
//             razorpay_payment_id;

//         payment.razorpaySignature =
//             razorpay_signature;

//         payment.status = "SUCCESS";

//         await payment.save();

//         booking.status = "CONFIRMED";
//         booking.paidAmount = payment.amount;

//         await booking.save();

//         event.availableSeats -= booking.quantity;

//         await event.save();

//         await sendBookingEmail(
//             user.email,
//             user.name,
//             event.title
//         );

//         res.status(200).json({
//             success: true,
//             message: "Your event is booked"
//         });

//     } catch (error) {
//         console.log("Error:", error);

//         res.status(500).json({
//             success: false,
//             message: "Error while payment verification"
//         });
//     }


// };

const razorpayWebhook = async (req, res) => {

    try {

        const webhookBody = req.body;
        const webhookSignature = req.headers["x-razorpay-signature"]
        const isWebhookValid = validateWebhookSignature(JSON.stringify(webhookBody), webhookSignature, process.env.RAZORPAY_WEBHOOK_SECRET);

        if (!isWebhookValid) {
            return res.status(400).json({
                success: false,
                message: "webhook signature is invalid"
            })
        }

        const paymentDetails = req.body.payload.payment.entity;

        const razorpayPaymentId = paymentDetails.id;
        const paymentStatus = paymentDetails.status;

        const payment = await paymentModel.findOne({
            razorpayOrderId: paymentDetails.order_id
        })

        if (!payment) {

            return res.status(404).json({
                success: false,
                message: "Payment record not found"
            });

        }

        if (payment.status === "SUCCESS") {

            return res.status(200).json({
                success: true,
                message: "Payment already processed"
            });

        }


        const booking =
            await bookingModel.findById(
                payment.bookingId
            );


        if (!booking) {

            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });

        }

        const event =
            await eventModel.findById(
                booking.eventId
            );

  
        if (!event) {

            return res.status(404).json({
                success: false,
                message: "Event not found"
            });

        }

        if (paymentStatus !== "captured") {
            payment.status = "FAILED"

            payment.razorpayPaymentId = razorpayPaymentId

            await payment.save();

            return res.status(200).json({
                success: false,
                message: "Payment failed"
            })
        }

        if (
            event.availableSeats <
            booking.quantity
        ) {

            return res.status(400).json({
                success: false,
                message: "Not enough seats available"
            });

        }

        //update payment details if success

        payment.razorpayPaymentId=razorpayPaymentId;
        payment.status="SUCCESS";

        await payment.save();

        //update bookings
        booking.status="CONFIRMED"
        booking.paidAmount=payment.amount;

        await booking.save();


        //seat updation
        event.availableSeats -= booking.quantity;

        await event.save();

        // send confirmation email
        const user = await userModel.findById(booking.userId);

        if(user){
            await sendBookingEmail(user.email,user.name,event.title);
        }

        res.status(200).json({
            success: true,
            message: "Event is booked"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal error while webhook verification"
        })
    }

};

const getPaymentStatus = async (req, res) => {

    try {

        const { bookingId } = req.params;

        const user = req.user;

        const payment = await paymentModel.findOne({
            bookingId,
            userId: user._id
        });
        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });

        }

        return res.status(200).json({

            success: true,

            paymentStatus: payment.status,

            bookingId: payment.bookingId

        });
    } catch (error) {

        console.log("Get payment status error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to get payment status"
        });

    }

};


module.exports = {
    createPaymentOrder,
    // verifyPaymentOrder,
    razorpayWebhook,
    getPaymentStatus
}