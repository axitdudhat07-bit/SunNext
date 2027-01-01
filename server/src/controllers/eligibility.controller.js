const Rebate = require("../models/Rebate");

const { checkEligibility } = require("../services/eligibility.service");

const checkCustomerEligibility = async (req, res, next) => {
  try {
    const userData = req.body;

    // Validate request body
    if (
      !userData ||
      typeof userData !== "object" ||
      Array.isArray(userData) ||
      Object.keys(userData).length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide customer eligibility information.",
      });
    }

    // Validate consumer type
    const allowedConsumerTypes = [
      "residential",
      "commercial",
      "industrial",
      "ghs_rwa_common_facility",
    ];

    if (
      userData.consumerType &&
      !allowedConsumerTypes.includes(userData.consumerType)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid consumer type.",
      });
    }

    // Validate solar capacity
    if (
      userData.installedCapacityKw !== undefined &&
      (typeof userData.installedCapacityKw !== "number" ||
        !Number.isFinite(userData.installedCapacityKw) ||
        userData.installedCapacityKw <= 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Installed capacity must be a positive number.",
      });
    }

    // Validate cumulative capacity
    if (
      userData.cumulativeCapacityKw !== undefined &&
      (typeof userData.cumulativeCapacityKw !== "number" ||
        !Number.isFinite(userData.cumulativeCapacityKw) ||
        userData.cumulativeCapacityKw < 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Cumulative capacity must be a valid non-negative number.",
      });
    }

    // Validate commissioning date
    if (userData.commissionedDate) {
      const date = new Date(userData.commissionedDate);

      if (Number.isNaN(date.getTime())) {
        return res.status(400).json({
          success: false,
          message: "Invalid commissioning date.",
        });
      }
    }

    // Validate boolean fields
    const booleanFields = [
      "gridConnected",
      "validConsumerAccount",
      "dcrCompliant",
    ];

    for (const field of booleanFields) {
      if (
        userData[field] !== undefined &&
        typeof userData[field] !== "boolean"
      ) {
        return res.status(400).json({
          success: false,
          message: `${field} must be true or false.`,
        });
      }
    }

    // Fetch all published rebate programs
    const rebates = await Rebate.find({
      isPublished: true,
    })
      .sort({ order: 1 })
      .lean();

    // Evaluate each rebate program
    const results = rebates.map((rebate) => checkEligibility(rebate, userData));

    // Calculate result summary
    const eligibleCount = results.filter(
      (item) => item.eligibilityStatus === "eligible",
    ).length;

    const notEligibleCount = results.filter(
      (item) => item.eligibilityStatus === "not_eligible",
    ).length;

    const notAssessableCount = results.filter(
      (item) => item.eligibilityStatus === "not_assessable",
    ).length;

    return res.status(200).json({
      success: true,
      message: "Eligibility check completed successfully.",

      data: {
        totalPrograms: results.length,
        eligibleCount,
        notEligibleCount,
        notAssessableCount,
        results,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  checkCustomerEligibility,
};
