require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Service = require("../models/Service");

const services = [
    {
        name: "Solar Panels",
        slug: "solar-panels",
        description:
            "Generate clean electricity using solar energy.",
        icon: "solar-panel",
        image: "",
        features: [
            "Solar solution options",
            "Energy requirement consultation"
        ],
        order: 1,
        isPublished: true
    },
    {
        name: "Solar Batteries",
        slug: "solar-batteries",
        description:
            "Store energy for use when you need it.",
        icon: "battery-charging",
        image: "",
        features: [
            "Energy storage options",
            "Battery solution consultation"
        ],
        order: 2,
        isPublished: true
    },
    {
        name: "Smart Air-Conditioning",
        slug: "smart-air-conditioning",
        description:
            "Improve comfort with smart cooling solutions.",
        icon: "air-vent",
        image: "",
        features: [
            "Smart cooling options",
            "Product consultation"
        ],
        order: 3,
        isPublished: true
    },
    {
        name: "Hot Water",
        slug: "hot-water",
        description:
            "Explore efficient hot water solutions.",
        icon: "waves",
        image: "",
        features: [
            "Hot water solution options",
            "Requirement consultation"
        ],
        order: 4,
        isPublished: true
    },
    {
        name: "LED",
        slug: "led",
        description:
            "Discover energy-efficient lighting.",
        icon: "lightbulb",
        image: "",
        features: [
            "LED lighting options",
            "Lighting consultation"
        ],
        order: 5,
        isPublished: true
    }
];

const seedServices = async () => {
    try {
        await connectDB();

        for (const service of services) {
            await Service.updateOne(
                { slug: service.slug },
                { $set: service },
                { upsert: true, runValidators: true }
            );
        }

        console.log(
            "Services data saved successfully!"
        );

        console.log(
            `Total services: ${services.length}`
        );

    } catch (error) {
        console.error(
            "Services seeding failed:",
            error.message
        );

        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedServices();