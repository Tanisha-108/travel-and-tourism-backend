
const Booking = require("../models/Booking");

// CREATE BOOKING
const createBooking = async (req, res) => {
    try {
        const { packageId, persons } = req.body;

        const Package = require("../models/Package");

        const selectedPackage = await Package.findById(packageId);

        if (!selectedPackage) {
            return res.status(404).json({
                success: false,
                message: "Package not found"
            });
        }

        const booking = new Booking({
            user: req.user.id,
            package: packageId,
            persons: persons,
            totalPrice: selectedPackage.price * persons
        });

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


// GET BOOKINGS
const getBookings = async (req, res) => {
    try {
        let bookings;

        if (req.user.role === "admin") {
            bookings = await Booking.find()
                .populate("user", "name email role")
                .populate("package");
        } else {
            bookings = await Booking.find({
                user: req.user.id
            })
                .populate("user", "name email")
                .populate("package");
        }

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
