const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({
    name: String,
    destination: String,
    description: String,
    duration: String,
    price: Number,
    hotel: String,
    transport: String,
    image: String
});

module.exports = mongoose.model("Package", packageSchema);