const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");
const publicRoutes = require("./routes/public.routes");

const app = express();

// Middleware
app.use(cors());

app.use(express.json({
    limit: "1mb"
}));

app.use(express.urlencoded({
    extended: true
}));

// API Routes
app.use("/api", healthRoutes);

app.use("/api/public", publicRoutes);

// Unknown route handling
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found.`
    });
});

// Global Error Handling
app.use((error, req, res, next) => {
    console.error("Server Error:", error);

    res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again."
    });
});

module.exports = app;