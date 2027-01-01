const Home = require("../models/Home");

const Service = require("../models/Service");
const { getPublicRebates } = require("./rebates.controller");
const { getServices } = require("./services.controller");

// GET /api/public/pages
const getPublicPages = async (req, res, next) => {
  const page = req.query.page || "home";

  if (page === "services") {
    return getServices(req, res, next);
  }
  if (page === "rebates") {
    return getPublicRebates(req, res, next);
  }
  if (page !== "home") {
    return res.status(400).json({
      success: false,
      message: "Invalid page requested.",
    });
  }
  try {
    const home = await Home.findOne({
      page: "home",
      isPublished: true,
    }).lean();

    if (!home) {
      return res.status(404).json({
        success: false,
        message: "Published homepage content not found.",
      });
    }

    // Show only currently active offers
    const now = new Date();

    const activeOffers = (home.offers || []).filter((offer) => {
      const started = !offer.startsAt || new Date(offer.startsAt) <= now;

      const notExpired = !offer.endsAt || new Date(offer.endsAt) >= now;

      return offer.isActive && started && notExpired;
    });

    return res.status(200).json({
      success: true,
      message: "Homepage data fetched successfully.",
      data: {
        ...home,
        offers: activeOffers,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicPages,
};
