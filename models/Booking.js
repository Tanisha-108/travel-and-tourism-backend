
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    package: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Package",
        required: true
    },

    bookingDate: {
        type: Date,
        default: Date.now
    },

    persons: {
        type: Number,
        required: true
    },

    totalPrice: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        default: "Pending"
    }

});

module.exports = mongoose.model("Booking", bookingSchema);
