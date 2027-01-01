
const express = require("express");

const router = express.Router();

const {
  checkCustomerEligibility,
} = require("../controllers/eligibility.controller");

const { getPublicPages } = require("../controllers/public.controller");

const {
  getServiceBySlug,
} = require("../controllers/services.controller");

const { createEnquiry } = require("../controllers/enquiry.controller");

// GET Home and Services Page Data
router.get("/pages", getPublicPages);

// GET Individual Service Details by Slug
router.get("/services/:slug", getServiceBySlug);

// POST Customer Eligibility Check
router.post("/eligibility/check", checkCustomerEligibility);

// POST Customer Enquiry
router.post("/enquiries", createEnquiry);

module.exports = router;
