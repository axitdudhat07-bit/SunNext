const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        image: {
            type: String,
            default: ""
        },

        icon: {
            type: String,
            default: ""
        },

        features: {
            type: [String],
            default: []
        },

        order: {
            type: Number,
            default: 0
        },

        isPublished: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        collection: "services"
    }
);

module.exports = mongoose.model(
    "Service",
    serviceSchema
);