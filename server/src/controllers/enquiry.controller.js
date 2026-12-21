const Enquiry = require("../models/Enquiry");

const ALLOWED_SERVICES = [
    "Solar Panels",
    "Solar Batteries",
    "Smart Air-Conditioning",
    "Hot Water",
    "LED"
];

// POST /api/public/enquiries
const createEnquiry = async (req, res, next) => {
    try {
        const {
            fullName,
            email,
            phone,
            service,
            message = "",
            sourcePage = "home"
        } = req.body || {};

        // Required field validation
        if (!fullName || !email || !phone || !service) {
            return res.status(400).json({
                success: false,
                message: "Name, email, phone and service are required."
            });
        }

        if (
            typeof fullName !== "string" ||
            typeof email !== "string" ||
            typeof phone !== "string" ||
            typeof service !== "string" ||
            typeof message !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid input field types."
            });
        }

        const cleanName = fullName.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanPhone = phone.trim();
        const cleanService = service.trim();

        if (cleanName.length < 2 || cleanName.length > 80) {
            return res.status(400).json({
                success: false,
                message: "Name must contain 2 to 80 characters."
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        if (!/^[+]?[\d\s()-]{7,20}$/.test(cleanPhone)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid phone number."
            });
        }

        if (!ALLOWED_SERVICES.includes(cleanService)) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid service."
            });
        }

        if (!["home", "services"].includes(sourcePage)) {
            return res.status(400).json({
                success: false,
                message: "Invalid source page."
            });
        }

        if (message.trim().length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Message cannot exceed 1000 characters."
            });
        }

        // Save enquiry in MongoDB
        const enquiry = await Enquiry.create({
            fullName: cleanName,
            email: cleanEmail,
            phone: cleanPhone,
            service: cleanService,
            message: message.trim(),
            sourcePage
        });

        return res.status(201).json({
            success: true,
            message: "Your enquiry has been submitted successfully.",
            data: {
                id: enquiry._id,
                fullName: enquiry.fullName,
                status: enquiry.status
            }
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        next(error);
    }
};

module.exports = {
    createEnquiry
};