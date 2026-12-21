const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required"],
            trim: true,
            minlength: 2,
            maxlength: 80
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            trim: true,
            lowercase: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please enter a valid email"
            ]
        },

        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true,
            match: [
                /^[+]?[\d\s()-]{7,20}$/,
                "Please enter a valid phone number"
            ]
        },

        service: {
            type: String,
            required: [true, "Please select a service"],
            trim: true
        },

        message: {
            type: String,
            trim: true,
            maxlength: 1000,
            default: ""
        },

        sourcePage: {
            type: String,
            enum: ["home", "services"],
            default: "home"
        },

        status: {
            type: String,
            enum: ["new", "contacted", "closed"],
            default: "new"
        }
    },
    {
        timestamps: true,
        collection: "enquiries"
    }
);

module.exports = mongoose.model("Enquiry", enquirySchema);