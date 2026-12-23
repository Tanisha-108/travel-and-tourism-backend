const Booking = require("../models/Booking");

const createBooking = async (req, res) => {
    try {
        const booking = new Booking(req.body);

        await booking.save();

        res.status(201).json({
            success: true,
            message: "Booking successful",
            data: booking
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user")
            .populate("package");

        res.json({
            success: true,
            data: bookings
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createBooking,
    getBookings
};