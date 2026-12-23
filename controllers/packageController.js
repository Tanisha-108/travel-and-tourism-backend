const Package = require("../models/Package");

const getPackages = async (req, res) => {
    try {
        const packages = await Package.find();

        res.json({
            success: true,
            data: packages
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const addPackage = async (req, res) => {
    try {
        const newPackage = new Package(req.body);

        await newPackage.save();

        res.json({
            success: true,
            message: "Package added successfully",
            data: newPackage
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getPackages,
    addPackage
};