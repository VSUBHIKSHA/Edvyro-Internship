
const express = require("express");
const router = express.Router();
const db = require("../database/db");
const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../data/internships.json");

const insertApplication = db.prepare(`
    INSERT INTO applications
    (internship_id, applicant_name, email, phone, resume_url)
    VALUES (?, ?, ?, ?, ?)
`);

router.post("/", (req, res) => {
    const { internship_id, applicant_name, email, phone, resume_url } = req.body;

    // Required field validation
    if (!internship_id || !applicant_name || !email || !phone || !resume_url) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    // Name validation
    if (typeof applicant_name !== "string" || applicant_name.trim().length < 2) {
        return res.status(400).json({
            success: false,
            message: "Enter a valid name"
        });
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (typeof email !== "string" || !emailPattern.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Enter a valid email"
        });
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(String(phone).trim())) {
        return res.status(400).json({
            success: false,
            message: "Enter a valid 10-digit phone number"
        });
    }

    // Resume URL validation
    try {
        const url = new URL(resume_url);
        if (url.protocol !== "https:") {
            throw new Error("HTTPS required");
        }
    } catch {
        return res.status(400).json({
            success: false,
            message: "Enter a valid HTTPS resume URL"
        });
    }

    // Verify internship ID
    const internships = JSON.parse(fs.readFileSync(dataPath, "utf8")).internships;
    const internship = internships.find(item => item.id === internship_id);

    if (!internship) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    // Save application
    try {
        insertApplication.run(
            internship_id,
            applicant_name.trim(),
            email.trim().toLowerCase(),
            String(phone).trim(),
            resume_url.trim()
        );

        res.status(201).json({
            success: true,
            message: "Application submitted successfully"
        });
    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                success: false,
                message: "You have already applied for this internship"
            });
        }

        res.status(500).json({
            success: false,
            message: "Unable to submit application"
        });
    }
});

module.exports = router;
