
const mongoose = require("mongoose");

// ------------------------------
// Eligibility Rule Schema
// ------------------------------

const eligibilityRuleSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true
    },

    label: {
      type: String,
      required: true
    },

    operator: {
      type: String,
      enum: [
        "equals",
        "notEquals",
        "in",
        "notIn",
        "lte",
        "gte",
        "onOrAfter",
        "isTrue",
        "isFalse"
      ],
      required: true
    },

    value: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    },

    required: {
      type: Boolean,
      default: true
    },

    helpText: {
      type: String,
      default: ""
    }
  },
  { _id: false }
);


// ------------------------------
// Subsidy Rate Slab Schema
// ------------------------------

const rateSlabSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true
    },

    fromKw: {
      type: Number,
      default: 0
    },

    toKw: Number,

    amountPerKw: Number,

    note: String
  },
  { _id: false }
);


// ------------------------------
// Contribution Rate Schema
// ------------------------------

const contributionRateSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true
    },

    label: {
      type: String,
      required: true
    },

    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    }
  },
  { _id: false }
);


// ------------------------------
// Official Source Schema
// ------------------------------

const sourceDocumentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    authority: {
      type: String,
      required: true
    },

    documentNumber: {
      type: String,
      default: ""
    },

    issuedOn: Date,

    url: {
      type: String,
      required: true
    },

    checkedOn: Date
  },
  { _id: false }
);


// ------------------------------
// Main Rebate Schema
// ------------------------------

const rebateSchema = new mongoose.Schema(
  {
    schemeCode: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    programName: {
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

    authority: {
      type: String,
      required: true
    },

    programType: {
      type: String,
      enum: [
        "central_subsidy",
        "state_top_up",
        "fee_waiver",
        "conditional_component",
        "energy_label"
      ],
      required: true
    },

    // Scheme's own validity
    programStatus: {
      type: String,
      enum: [
        "active",
        "inactive",
        "historical",
        "information_only"
      ],
      default: "active"
    },

    // Actual application availability
    applicationStatus: {
      type: String,
      enum: [
        "open",
        "paused",
        "ula_only_or_state_allocations",
        "check_with_authority",
        "not_applicable"
      ],
      default: "check_with_authority"
    },

    summary: {
      type: String,
      required: true
    },

    description: {
      type: String,
      default: ""
    },

    serviceSlugs: {
      type: [String],
      default: []
    },

    jurisdiction: {
      country: {
        type: String,
        default: "India"
      },

      states: {
        type: [String],
        default: []
      }
    },

    // Structured benefit information
    benefit: {
      type: {
        type: String,
        enum: [
          "direct_subsidy",
          "state_top_up",
          "fee_waiver",
          "conditional_component",
          "energy_label"
        ],
        required: true
      },

      currency: {
        type: String,
        default: "INR"
      },

      fixedAmount: Number,

      maximumAmount: Number,

      maximumCapacityKw: Number,

      rateSlabs: {
        type: [rateSlabSchema],
        default: []
      },

      benchmarkCostSlabs: {
        type: [rateSlabSchema],
        default: []
      },

      contributionRates: {
        type: [contributionRateSchema],
        default: []
      },

      formula: {
        type: String,
        default: ""
      },

      notes: {
        type: String,
        default: ""
      }
    },

    eligibilityRules: {
      type: [eligibilityRuleSchema],
      default: []
    },

    exclusions: {
      type: [String],
      default: []
    },

    conditions: {
      type: [String],
      default: []
    },

    requiredDocuments: {
      type: [String],
      default: []
    },

    applicationSteps: {
      type: [String],
      default: []
    },

    availabilityNote: {
      type: String,
      default: ""
    },

    validFrom: Date,

    validUntil: Date,

    // Government document references
    sourceDocuments: {
      type: [sourceDocumentSchema],
      default: []
    },

    lastVerifiedAt: {
      type: Date,
      default: Date.now
    },

    disclaimer: {
      type: String,
      default: ""
    },

    isPublished: {
      type: Boolean,
      default: false
    },

    order: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true,
    collection: "rebates"
  }
);

module.exports = mongoose.model(
  "Rebate",
  rebateSchema
);
