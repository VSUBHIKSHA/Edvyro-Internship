
const express = require("express");
const path = require("path");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const internshipRoutes = require("./routers/internships");
const boardRoutes = require("./routers/board");
const applicationRoutes = require("./routers/applications");

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 3000;

// Security headers
app.use(helmet());

// Request size limit
app.use(express.json({ limit: "10kb" }));

// API rate limiter
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", apiLimiter);

// Serve frontend files
app.use(express.static(__dirname));

// API routes
app.use("/api/internships", internshipRoutes);
app.use("/api/board/internships", boardRoutes);
app.use("/api/applications", applicationRoutes);

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "InternshipHub Pro is running",
        timestamp: new Date().toISOString()
    });
});
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});
app.use((req, res, next) => {
    console.log(
        `${new Date().toISOString()} - ${req.method} ${req.url}`
    );
    next();
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`InternshipHub Pro running on port ${PORT}`);
});
