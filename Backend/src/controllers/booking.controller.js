const { default: mongoose } = require("mongoose");
const eventModel = require("../models/events.model");
const otpModel = require("../models/otp.model");
const { sendOtpEmail, sendBookingEmail } = require("../utils/nodemailer");
const { validateCreateBookingEvent } = require("../middleware/validate.middleware");
const bookingModel = require("../models/booking.model");


const generateOtp = () => {
    return Math.floor(Math.random() * 100000 + 100000);
}

const requestBookingOtp = async (req, res) => {

    try {
        const { eventId } = req.params;
        const user = req.user;

        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(eventId);

        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "Event id is required"
            });
        }

        const event = await eventModel.findOne(objectId);
        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            })
        }

        const ifBookingExist = await bookingModel.findOne({ userId: user._id, eventId });
        if (ifBookingExist) {
            return res.status(400).json({
                success: false,
                message: "Event is already booked"
            })
        }
        console.log("nnn", ifBookingExist)

        if (event.availableSeats <= 0) {
            return res.status(400).json({
                success: false,
                message: "No seats available"
            })
        }

        await otpModel.deleteMany({
            email: user.email,
            action: "event_booking"
        })


        const otp = generateOtp();

        await otpModel.create({
            email: user.email,
            otp,
            action: "event_booking"
        });

        // sending OTP
        await sendOtpEmail(user.email, otp, "event_booking");


        res.status(200).json({
            success: true,
            message: "OTP sent to your email"
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal error"
        })
    }
}

const verifyBookingOtp = async (req, res) => {
    const { eventId } = req.params

    try {
        const { otp } = req.body || {}
        const user = req.user;

        if (!otp) {
            return res.status(400).json({
                success: false,
                message: "OTP is required"
            })
        }

        const otpExist = await otpModel.findOne({
            email: user.email,
            otp,
            action: "event_booking"
        });


        if (!otpExist) {
            return res.status(404).json({
                success: false,
                message: "Invalid or Expired OTP"
            })
        }


        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(eventId);

        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "Event id is required"
            });
        }


        //confirmation email but not here use this after payment if online payment
        // const event = await eventModel.findOne(objectId);
        // console.log("event booking",event)

        // await sendBookingEmail(user.email,user.name,event.title)
        res.status(200).json({
            success: true,
            message: "OTP verified"
        })


    } catch (error) {
        console.log("verifybookingOtp", error)
        res.status(500).json({
            success: false,
            message: "Internal error while verifying OTP"
        })
    }
}

const createBooking = async (req, res) => {
    const { eventId } = req.params;
    const user = req.user;
    const { quantity } = req.body || {}

    try {
        const validatError = validateCreateBookingEvent(req, res);
        if (validatError) {
            return res.status(400).json({
                success: false,
                message: validatError
            })
        }
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id format"
            });
        }

        const objectId = new mongoose.Types.ObjectId(eventId);

        // Optional: validate the id format (useful for MongoDB ObjectIds)
        if (!objectId) {
            return res.status(400).json({
                success: false,
                message: "Event id is required"
            });
        }

        //event checking
        const event = await eventModel.findOne(objectId);
        if (!event) {
            return res.status(400).json({
                success: false,
                message: "Event not fount"
            })
        }

        // quantity checking
        if (quantity > event.availableSeats) {
            return res.status(400).json({
                success: false,
                message: "No enough seats available"
            })
        }

        const bookings = await bookingModel.create({
            userId: user._id,
            eventId,
            quantity,
            status: "PENDING"
        })

        res.status(200).json({
            success: true,
            message: "Proceded to payment",
            bookings
        })

    } catch (error) {
        console.log("create booking error", error.message)
        res.status(500).json({
            success: false,
            message: "Internal error while Booking"
        })

    }
}

const myBookings = async (req, res) => {
    try {
        const user = req.user;

        const bookings = await bookingModel
            .find({ userId: user._id })
            .populate("eventId");

        if (bookings.length === 0) {
            return res.status(200).json({
                success: true,
                message: "You have no bookings"
            })
        }

        res.status(200).json({
            success: true,
            message: "Your bookings",
            bookings
        })
    } catch (error) {
        console.log("voo", error)
        res.status(500).json({
            success: false,
            message: "Error while fetching bookings"
        })
    }
}

module.exports = {
    requestBookingOtp,
    verifyBookingOtp,
    createBooking,
    myBookings
}