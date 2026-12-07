const express = require("express");
const router = express.Router();
const db = require("../database/db");

// Allowed fields
const fields = [
    "title",
    "company",
    "domain",
    "location",
    "mode",
    "duration",
    "stipend",
    "skills",
    "description"
];

// Validate internship data
function validateInternship(data) {
    const errors = [];

    fields.forEach((field) => {
        if (
            typeof data[field] !== "string" ||
            data[field].trim() === ""
        ) {
            errors.push(`${field} is required and must be text`);
        }
    });

    return errors;
}

// GET: All internships with pagination
router.get("/", (req, res) => {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
    const offset = (page - 1) * limit;

    const internships = db.prepare(`
        SELECT * FROM internships
        ORDER BY id DESC
        LIMIT ? OFFSET ?
    `).all(limit, offset);

    const total = db.prepare(
        "SELECT COUNT(*) AS count FROM internships"
    ).get().count;

    res.json({
        success: true,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        },
        data: internships
    });
});

// GET: Internship by ID
router.get("/:id", (req, res) => {
    const internship = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(req.params.id);

    if (!internship) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    res.json({
        success: true,
        data: internship
    });
});

// POST: Create internship
router.post("/", (req, res) => {
    const errors = validateInternship(req.body);

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            errors
        });
    }

    const values = fields.map(field => req.body[field].trim());

    const result = db.prepare(`
        INSERT INTO internships (
            title, company, domain, location, mode,
            duration, stipend, skills, description
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(...values);

    const internship = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(result.lastInsertRowid);

    res.status(201).json({
        success: true,
        message: "Internship created successfully",
        data: internship
    });
});

// PUT: Update internship
router.put("/:id", (req, res) => {
    const existing = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(req.params.id);

    if (!existing) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    const errors = validateInternship(req.body);

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            errors
        });
    }

    const values = fields.map(field => req.body[field].trim());

    db.prepare(`
        UPDATE internships SET
            title = ?, company = ?, domain = ?, location = ?,
            mode = ?, duration = ?, stipend = ?, skills = ?,
            description = ?
        WHERE id = ?
    `).run(...values, req.params.id);

    const updated = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(req.params.id);

    res.json({
        success: true,
        message: "Internship updated successfully",
        data: updated
    });
});

// DELETE: Remove internship
router.delete("/:id", (req, res) => {
    const result = db.prepare(
        "DELETE FROM internships WHERE id = ?"
    ).run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    res.json({
        success: true,
        message: "Internship deleted successfully"
    });
});

module.exports = router;