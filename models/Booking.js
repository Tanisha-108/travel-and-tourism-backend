const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    package: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Package"
    },
    bookingDate: {
        type: Date,
        default: Date.now
    },
    persons: Number,
    totalPrice: Number,
    status: {
        type: String,
        default: "Pending"
    }
});

module.exports = mongoose.model("Booking", bookingSchema);