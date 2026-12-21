require("dotenv").config();

const mongoose = require("mongoose");

const connectDB = require("../config/db");
const Home = require("../models/Home");

const seedHome = async () => {
  try {
    await connectDB();

    const homeData = {
      page: "home",
      isPublished: true,

      hero: {
        eyebrow: "POWER YOUR FUTURE",
        title: "Clean Energy. Smarter Living.",
        subtitle:
          "Discover reliable solar energy and smart home solutions for a better future.",
        image: "",
        primaryButtonText: "Explore Services",
        primaryButtonLink: "#services",
      },

      sections: [
        {
          key: "about",
          title: "Welcome to SunNext",
          subtitle: "A Smarter Energy Future",
          description:
            "We provide modern energy and smart home solutions to help customers build a more efficient lifestyle.",
          order: 1,
          isActive: true,
          items: [],
        },
        {
          key: "solutions",
          title: "Our Solutions",
          subtitle: "Explore What We Offer",
          description:
            "Choose the right technology for your home and business.",
          order: 2,
          isActive: true,
          items: [
            {
              title: "Solar Panels",
              description: "Generate clean electricity using solar energy.",
              icon: "solar-panel",
            },
            {
              title: "Solar Batteries",
              description: "Store energy for use when you need it.",
              icon: "battery-charging",
            },
            {
              title: "Smart Air-Conditioning",
              description: "Improve comfort with smart cooling solutions.",
              icon: "air-vent",
            },
            {
              title: "Hot Water",
              description: "Explore efficient hot water solutions.",
              icon: "waves",
            },
            {
              title: "LED",
              description: "Discover energy-efficient lighting.",
              icon: "lightbulb",
            },
          ],
        },
      ],

      offers: [
        {
          title: "Special Solar Consultation Offer",
          description:
            "Get expert guidance for your solar energy requirements. Contact SunNext today.",

          image: "",

          buttonText: "Enquire Now",
          buttonLink: "#enquiry",

          isActive: true,

          startsAt: new Date(),

          endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      ],

      installApp: {
        enabled: true,
        title: "Install the SunNext App",
        description: "Manage your energy solutions easily from your mobile.",

        androidUrl: "",
        iosUrl: "",
      },
    };

    const home = await Home.findOneAndUpdate(
      { page: "home" },
      { $set: homeData },
      {
        upsert: true,
        returnDocument: "after",
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    console.log("Homepage data saved successfully!");
    console.log("Home ID:", home._id);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedHome();
