const mongoose = require("mongoose");

const homeSchema = new mongoose.Schema(
    {
        page: {
            type: String,
            required: true,
            unique: true,
            default: "home"
        },

        isPublished: {
            type: Boolean,
            default: false
        },

        hero: {
            eyebrow: String,
            title: String,
            subtitle: String,
            image: String,
            primaryButtonText: String,
            primaryButtonLink: String
        },

        sections: [
            {
                key: String,
                title: String,
                subtitle: String,
                description: String,
                image: String,
                order: Number,
                isActive: {
                    type: Boolean,
                    default: true
                },

                items: [
                    {
                        title: String,
                        description: String,
                        image: String,
                        icon: String
                    }
                ]
            }
        ],

        offers: [
            {
                title: String,
                description: String,
                image: String,
                buttonText: String,
                buttonLink: String,
                isActive: {
                    type: Boolean,
                    default: true
                },
                startsAt: Date,
                endsAt: Date
            }
        ],

        installApp: {
            enabled: {
                type: Boolean,
                default: false
            },
            title: String,
            description: String,
            androidUrl: String,
            iosUrl: String
        }
    },
    {
        timestamps: true,
        collection: "homes"
    }
);

module.exports = mongoose.model("Home", homeSchema);