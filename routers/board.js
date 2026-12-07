
const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../data/internships.json");

// GET all sample internships
router.get("/", (req, res) => {
    try {
        const fileData = fs.readFileSync(dataPath, "utf8");
        const internships = JSON.parse(fileData).internships;

        res.json({
            success: true,
            data: internships
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to load internships"
        });
    }
});

module.exports = router;
