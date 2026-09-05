const { default: mongoose } = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        eventId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "event",
            required: true
        },

        quantity: {
            type: Number,
            required: true,
            min: 1
        },

        paidAmount: {
            type: Number,
            required: true,
            default:"0"
        },

        status: {
            type: String,
            enum: ["PENDING", "CONFIRMED", "CANCELLED"],
            default: "PENDING"
        }
    },
    { timestamps: true }
);

const bookingModel = new mongoose.model("booking",bookingSchema);

module.exports = bookingModel;