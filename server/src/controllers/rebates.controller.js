
const Rebate = require("../models/Rebate");

// GET /api/public/pages?page=rebates
const getPublicRebates = async (req, res, next) => {
  try {
    const { service } = req.query;

    const filter = {
      isPublished: true
    };

    // Optional service filter
    if (service) {
      filter.serviceSlugs = service;
    }

    const rebates = await Rebate.find(filter)
      .sort({ order: 1 })
      .lean();

    const now = new Date();

    const formattedRebates = rebates.map((rebate) => {
      const notStarted =
        rebate.validFrom &&
        new Date(rebate.validFrom) > now;

      const expired =
        rebate.validUntil &&
        new Date(rebate.validUntil) < now;

      let displayStatus = rebate.programStatus;

      if (notStarted) {
        displayStatus = "upcoming";
      } else if (expired) {
        displayStatus = "expired";
      }

      return {
        ...rebate,

        displayStatus,

        validity: {
          isWithinConfiguredDates:
            !notStarted && !expired,

          checkedAt: now
        }
      };
    });

    return res.status(200).json({
      success: true,

      message: "Government rebate information fetched successfully.",

      data: {
        page: "rebates",
        total: formattedRebates.length,
        asOf: now,
        rebates: formattedRebates
      }
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicRebates
};
