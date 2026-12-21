const express = require("express");

const router = express.Router();

const {
    getPublicPages
} = require("../controllers/public.controller");

const {
    createEnquiry
} = require("../controllers/enquiry.controller");

// GET Home Page Data
router.get("/pages", getPublicPages);

// POST Customer Enquiry
router.post("/enquiries", createEnquiry);

module.exports = router;