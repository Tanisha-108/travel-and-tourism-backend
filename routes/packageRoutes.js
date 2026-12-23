const express = require("express");
const router = express.Router();

const {
    getPackages,
    addPackage
} = require("../controllers/packageController");

router.get("/", getPackages);
router.post("/", addPackage);

module.exports = router;