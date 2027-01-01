
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Rebate = require("../models/Rebate");

const VERIFIED_DATE = new Date("2026-12-30T00:00:00.000Z");

const MNRE_GUIDELINES =
  "https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf";

const GUJARAT_GR =
  "https://guvnl.com/documents/PMSGMBY_22.10.2026.pdf";

const PIB_APPLICATION_UPDATE =
  "https://www.pib.gov.in/PressReleaseIframePage.aspx?Lang=1&PRID=2351419&Reg=3";

const BEE_LABELS =
  "https://www.beeindia.gov.in/show_content.php?lang=1&level=1&lid=322&ls_id=372";

const makeSource = (
  title,
  authority,
  url,
  documentNumber = "",
  issuedOn = undefined
) => ({
  title,
  authority,
  url,
  documentNumber,
  issuedOn,
  checkedOn: VERIFIED_DATE
});

const rebates = [

  // ==========================================
  // 1. PM SURYA GHAR - CENTRAL CFA
  // ==========================================

  {
    schemeCode: "IN-MNRE-PMSG-CFA-2024",
    programName: "PM Surya Ghar: Muft Bijli Yojana - Central CFA",
    slug: "pm-surya-ghar-central-cfa",

    authority: "Ministry of New and Renewable Energy, Government of India",

    programType: "central_subsidy",
    programStatus: "active",

    applicationStatus: "ula_only_or_state_allocations",

    summary:
      "Central Financial Assistance for eligible residential rooftop solar systems.",

    description:
      "Central government financial assistance is calculated according to installed rooftop solar PV module capacity. The scheme is for eligible residential consumers with grid-connected electricity connections.",

    serviceSlugs: ["solar-panels"],

    jurisdiction: {
      country: "India",
      states: []
    },

    benefit: {
      type: "direct_subsidy",
      currency: "INR",

      rateSlabs: [
        {
          label: "First 2 kWp",
          fromKw: 0,
          toKw: 2,
          amountPerKw: 30000,
          note: "₹30,000 per kWp for the first 2 kWp."
        },
        {
          label: "Additional capacity above 2 kWp up to 3 kWp",
          fromKw: 2,
          toKw: 3,
          amountPerKw: 18000,
          note: "₹18,000 per additional kWp."
        }
      ],

      maximumAmount: 78000,

      formula:
        "₹30,000 × first 2 kWp + ₹18,000 × next 1 kWp. Maximum Central CFA is ₹78,000.",

      notes:
        "No additional CFA is provided for capacity beyond 3 kWp. Battery capacity is not used to calculate CFA."
    },

    eligibilityRules: [
      {
        key: "consumerType",
        label: "Consumer Type",
        operator: "equals",
        value: "residential",
        required: true,
        helpText: "The applicant must be a residential electricity consumer."
      },
      {
        key: "gridConnected",
        label: "Grid Connected System",
        operator: "isTrue",
        value: true,
        required: true,
        helpText: "The rooftop solar system must be grid connected."
      },
      {
        key: "validConsumerAccount",
        label: "Valid Electricity Consumer Account",
        operator: "isTrue",
        value: true,
        required: true,
        helpText: "A valid DISCOM Consumer Account Number or equivalent consumer ID is required."
      },
      {
        key: "dcrCompliant",
        label: "Domestic Content Requirement",
        operator: "isTrue",
        value: true,
        required: true,
        helpText: "Eligible solar modules must use domestically manufactured modules made from domestically manufactured cells."
      }
    ],

    exclusions: [
      "Commercial and industrial consumers are not eligible for this residential CFA.",
      "Non-DCR solar modules make the installation ineligible for CFA.",
      "No additional CFA is provided beyond 3 kWp."
    ],

    conditions: [
      "Application must follow the official National Portal process or an applicable approved ULA allocation.",
      "The customer must select a vendor registered on the National Portal.",
      "Installation and DISCOM verification are required for subsidy processing.",
      "For battery-hybrid installations, CFA is calculated using solar PV module capacity, not battery capacity."
    ],

    applicationSteps: [
      "Check the official PM Surya Ghar National Portal.",
      "Check application-slot availability.",
      "Register using the valid electricity Consumer Account Number.",
      "Select an eligible registered vendor.",
      "Complete installation and required DISCOM verification.",
      "Follow the portal process for CFA disbursement."
    ],

    availabilityNote:
      "IMPORTANT: PIB announcement dated 18 December 2026 states that fresh non-ULA applications are paused because the active application target has been reached. Applications through State/UT ULA allocations may continue. Check the National Portal for newly released slots.",

    validFrom: new Date("2024-02-13"),
    validUntil: new Date("2027-03-31"),

    sourceDocuments: [
      makeSource(
        "PM Surya Ghar Central Financial Assistance Guidelines",
        "MNRE, Government of India",
        MNRE_GUIDELINES,
        "OM No. 318/17/2024-Grid Connected Rooftop",
        new Date("2024-06-07")
      ),

      makeSource(
        "PM Surya Ghar Application Availability Update",
        "Press Information Bureau / MNRE",
        PIB_APPLICATION_UPDATE,
        "PIB Release ID 2351419",
        new Date("2026-12-18")
      )
    ],

    lastVerifiedAt: VERIFIED_DATE,

    disclaimer:
      "This is a preliminary scheme-information record, not an approval or guarantee of subsidy. Application slots and final eligibility must be confirmed through the official portal.",

    isPublished: true,
    order: 1
  },


  // ==========================================
  // 2. GUJARAT ADDITIONAL STATE SUBSIDY
  // ==========================================

  {
    schemeCode: "GJ-PMSG-STATE-TOPUP-2026",

    programName:
      "Gujarat Additional State Subsidy - PM Surya Ghar",

    slug: "gujarat-pm-surya-ghar-state-topup",

    authority: "Energy and Petrochemicals Department, Government of Gujarat",

    programType: "state_top_up",
    programStatus: "active",

    applicationStatus: "check_with_authority",

    summary:
      "Additional State subsidy support for qualifying small residential rooftop solar systems up to 2.18 kWp.",

    description:
      "The Government of Gujarat provides additional support over the Central PM Surya Ghar CFA. The consumer contribution is 5% of benchmark cost for SC/ST residential consumers and 10% for other residential consumers. The State support is the remaining eligible benchmark cost after deducting Central CFA and consumer contribution.",

    serviceSlugs: ["solar-panels"],

    jurisdiction: {
      country: "India",
      states: ["Gujarat"]
    },

    benefit: {
      type: "state_top_up",
      currency: "INR",

      maximumCapacityKw: 2.18,

      benchmarkCostSlabs: [
        {
          label: "First 2 kW",
          fromKw: 0,
          toKw: 2,
          amountPerKw: 50000,
          note: "Benchmark cost is ₹50,000 per kW."
        },
        {
          label: "Additional capacity above 2 kW up to 2.18 kW",
          fromKw: 2,
          toKw: 2.18,
          amountPerKw: 45000,
          note: "Benchmark cost is ₹45,000 per additional kW."
        }
      ],

      contributionRates: [
        {
          category: "sc_st",
          label: "SC/ST Residential Consumer",
          percentage: 5
        },
        {
          category: "other_residential",
          label: "Other Residential Consumer",
          percentage: 10
        }
      ],

      formula:
        "State subsidy = eligible benchmark cost - Central CFA - consumer contribution.",

      notes:
        "Final State subsidy depends on approved benchmark cost, Central CFA, consumer category and applicable DISCOM verification."
    },

    eligibilityRules: [
      {
        key: "state",
        label: "State",
        operator: "equals",
        value: "Gujarat",
        required: true
      },
      {
        key: "consumerType",
        label: "Consumer Type",
        operator: "equals",
        value: "residential",
        required: true
      },
      {
        key: "installedCapacityKw",
        label: "Installed DC Solar Capacity",
        operator: "lte",
        value: 2.18,
        required: true,
        helpText: "Installed rooftop solar DC capacity must not exceed 2.18 kWp."
      },
      {
        key: "commissionedDate",
        label: "Commissioning Date",
        operator: "onOrAfter",
        value: "2026-10-22",
        required: true
      },
      {
        key: "cumulativeCapacityKw",
        label: "Cumulative Rooftop Solar Capacity",
        operator: "lte",
        value: 2.18,
        required: true
      }
    ],

    exclusions: [
      "Installed DC capacity above 2.18 kWp is not eligible for this additional State subsidy.",
      "The cumulative rooftop solar capacity must remain within 2.18 kWp for the specified conditions.",
      "The scheme is for residential consumers."
    ],

    conditions: [
      "System must be commissioned on or after 22 October 2026.",
      "The State subsidy is the residual amount after Central CFA and consumer contribution.",
      "SC/ST residential consumers contribute 5% of benchmark cost.",
      "Other residential consumers contribute 10% of benchmark cost.",
      "Beneficiaries are restricted from adding additional rooftop solar capacity for three years from installation.",
      "Existing installations below 2.18 kWp can be considered only within the cumulative 2.18 kWp limit.",
      "The State subsidy remains linked to the implementation period of PM Surya Ghar."
    ],

    applicationSteps: [
      "Verify eligibility with the relevant Gujarat DISCOM.",
      "Check current PM Surya Ghar application availability.",
      "Confirm installed and cumulative DC capacity.",
      "Complete applicable scheme and commissioning requirements.",
      "Follow the DISCOM process for State subsidy DBT."
    ],

    availabilityNote:
      "The Gujarat GR establishes the additional support, but fresh direct PM Surya Ghar applications were paused in the 18 December 2026 PIB update. Confirm current eligibility and application availability with the relevant Gujarat DISCOM before promising this benefit.",

    validFrom: new Date("2026-10-22"),
    validUntil: new Date("2027-03-31"),

    sourceDocuments: [
      makeSource(
        "Gujarat Additional State Subsidy GR",
        "Energy and Petrochemicals Department, Government of Gujarat",
        GUJARAT_GR,
        "EPCD/BUD/e-file/20/2025/2435/B1",
        new Date("2026-10-22")
      ),

      makeSource(
        "PM Surya Ghar Application Availability Update",
        "Press Information Bureau / MNRE",
        PIB_APPLICATION_UPDATE,
        "PIB Release ID 2351419",
        new Date("2026-12-18")
      )
    ],

    lastVerifiedAt: VERIFIED_DATE,

    disclaimer:
      "The calculator provides only a preliminary estimate. Category, benchmark cost, previous installations, commissioning date and final subsidy must be verified by the competent DISCOM.",

    isPublished: true,
    order: 2
  },


  // ==========================================
  // 3. GUJARAT METER AND CONNECTION CHARGE WAIVER
  // ==========================================

  {
    schemeCode: "GJ-RTS-CHARGE-WAIVER-2025",

    programName:
      "Gujarat Rooftop Solar Meter and Connectivity Charge Waiver",

    slug: "gujarat-rooftop-solar-charge-waiver",

    authority: "Government of Gujarat / GUVNL / Applicable DISCOMs",

    programType: "fee_waiver",
    programStatus: "active",
    applicationStatus: "check_with_authority",

    summary:
      "Aggregate waiver of ₹2,950 in specified rooftop solar meter and connectivity charges.",

    description:
      "The Government of Gujarat GR dated 5 August 2025 provides a waiver of meter, meter-testing, meter-box and connectivity charges aggregating to ₹2,950 for qualifying new residential rooftop solar systems up to 6 kW and common-facility connections of GHS/RWAs. The 22 October 2026 GR references these provisions and states that the other provisions of the earlier GR continue.",

    serviceSlugs: ["solar-panels"],

    jurisdiction: {
      country: "India",
      states: ["Gujarat"]
    },

    benefit: {
      type: "fee_waiver",
      currency: "INR",
      fixedAmount: 2950,
      maximumCapacityKw: 6,

      notes:
        "This is a waiver of specified charges, not a cash payment or direct subsidy."
    },

    eligibilityRules: [
      {
        key: "consumerType",
        label: "Consumer Type",
        operator: "in",
        value: ["residential", "ghs_rwa_common_facility"],
        required: true
      },
      {
        key: "installedCapacityKw",
        label: "Installed Capacity",
        operator: "lte",
        value: 6,
        required: true
      }
    ],

    conditions: [
      "Applies to the specified eligible new rooftop solar systems.",
      "Applies to residential sector connections and qualifying GHS/RWA common-facility connections.",
      "Applicable DISCOM processing and verification are required."
    ],

    availabilityNote:
      "Confirm the charge waiver against the current DISCOM fee schedule and application process before quoting it to customers.",

    sourceDocuments: [
      makeSource(
        "Gujarat Government Resolution - Additional State Subsidy and Continued Previous Provisions",
        "Energy and Petrochemicals Department, Government of Gujarat",
        GUJARAT_GR,
        "EPCD/BUD/e-file/20/2025/2435/B1",
        new Date("2026-10-22")
      )
    ],

    lastVerifiedAt: VERIFIED_DATE,

    disclaimer:
      "This benefit is a charge waiver and must not be added to the customer's cash subsidy estimate.",

    isPublished: true,
    order: 3
  },


  // ==========================================
  // 4. SOLAR BATTERY - CONDITIONAL CFA RULE
  // ==========================================

  {
    schemeCode: "IN-MNRE-PMSG-BATTERY-COMPONENT",

    programName:
      "PM Surya Ghar - Battery Storage Component Information",

    slug: "pm-surya-ghar-battery-component",

    authority: "Ministry of New and Renewable Energy, Government of India",

    programType: "conditional_component",
    programStatus: "information_only",
    applicationStatus: "check_with_authority",

    summary:
      "Battery storage may be an additional rooftop solar component, but Central CFA is calculated using solar PV module capacity.",

    description:
      "MNRE guidelines allow additional technology components such as battery storage in rooftop solar installations. The CFA calculation is based on the capacity of solar modules installed, not battery storage capacity.",

    serviceSlugs: ["solar-batteries", "solar-panels"],

    jurisdiction: {
      country: "India",
      states: []
    },

    benefit: {
      type: "conditional_component",
      currency: "INR",

      notes:
        "No separate battery-capacity-based PM Surya Ghar CFA is specified in the cited guidelines. The eligible rooftop PV system must meet the applicable scheme conditions."
    },

    conditions: [
      "Battery storage may be included as an additional technology component.",
      "Central CFA is calculated on installed solar PV module capacity.",
      "Applicable technical and DISCOM requirements must be checked."
    ],

    sourceDocuments: [
      makeSource(
        "PM Surya Ghar Central Financial Assistance Guidelines",
        "MNRE, Government of India",
        MNRE_GUIDELINES,
        "OM No. 318/17/2024-Grid Connected Rooftop",
        new Date("2024-06-07")
      )
    ],

    lastVerifiedAt: VERIFIED_DATE,

    disclaimer:
      "This is scheme information, not a separate battery purchase subsidy approval.",

    isPublished: true,
    order: 4
  },


  // ==========================================
  // 5. BEE AIR CONDITIONING LABEL
  // ==========================================

  {
    schemeCode: "IN-BEE-AC-LABEL",

    programName: "BEE Room Air Conditioner Star Labelling",

    slug: "bee-air-conditioner-star-labelling",

    authority: "Bureau of Energy Efficiency, Government of India",

    programType: "energy_label",
    programStatus: "information_only",
    applicationStatus: "not_applicable",

    summary:
      "BEE Star Labelling provides energy-efficiency information for covered room air conditioners.",

    description:
      "The BEE Standards and Labelling programme includes covered room air conditioners. Star labels help consumers compare appliance energy performance.",

    serviceSlugs: ["smart-air-conditioning"],

    jurisdiction: {
      country: "India",
      states: []
    },

    benefit: {
      type: "energy_label",
      currency: "INR",

      notes:
        "Energy-efficiency information only. This record does not claim a direct cash purchase subsidy."
    },

    conditions: [
      "Check the exact appliance model and applicable label period.",
      "Compare the BEE label displayed on the actual product."
    ],

    sourceDocuments: [
      makeSource(
        "BEE Standards and Labelling Programme",
        "Bureau of Energy Efficiency, Government of India",
        BEE_LABELS
      )
    ],

    lastVerifiedAt: VERIFIED_DATE,

    disclaimer:
      "A BEE star label is an energy-efficiency rating and is not a cash rebate.",

    isPublished: true,
    order: 5
  },


  // ==========================================
  // 6. BEE LED LABEL
  // ==========================================

  {
    schemeCode: "IN-BEE-LED-LABEL",

    programName: "BEE LED Lamp Star Labelling",

    slug: "bee-led-star-labelling",

    authority: "Bureau of Energy Efficiency, Government of India",

    programType: "energy_label",
    programStatus: "information_only",
    applicationStatus: "not_applicable",

    summary:
      "BEE has an appliance labelling category for LED lamps.",

    description:
      "Covered LED lamps appear in the BEE Standards and Labelling programme. Consumers can use applicable label information to understand appliance energy performance.",

    serviceSlugs: ["led"],

    jurisdiction: {
      country: "India",
      states: []
    },

    benefit: {
      type: "energy_label",
      currency: "INR",

      notes:
        "This is an appliance energy-efficiency label record, not a direct LED purchase subsidy."
    },

    conditions: [
      "Check the applicable product category and label period."
    ],

    sourceDocuments: [
      makeSource(
        "BEE Standards and Labelling Programme",
        "Bureau of Energy Efficiency, Government of India",
        BEE_LABELS
      )
    ],

    lastVerifiedAt: VERIFIED_DATE,

    disclaimer:
      "BEE labelling must not be presented as a cash subsidy.",

    isPublished: true,
    order: 6
  },


  // ==========================================
  // 7. BEE ELECTRIC WATER HEATER LABEL
  // ==========================================

  {
    schemeCode: "IN-BEE-ELECTRIC-WATER-HEATER-LABEL",

    programName: "BEE Electric Water Heater Star Labelling",

    slug: "bee-electric-water-heater-labelling",

    authority: "Bureau of Energy Efficiency, Government of India",

    programType: "energy_label",
    programStatus: "information_only",
    applicationStatus: "not_applicable",

    summary:
      "BEE mandatory appliance labelling includes stationary storage type electric water heaters.",

    description:
      "Consumers can use BEE labelling information to compare energy performance of covered electric water heaters. This is different from a direct solar water-heater subsidy.",

    serviceSlugs: ["hot-water"],

    jurisdiction: {
      country: "India",
      states: []
    },

    benefit: {
      type: "energy_label",
      currency: "INR",

      notes:
        "Energy-efficiency information only. No direct cash rebate is claimed by this record."
    },

    sourceDocuments: [
      makeSource(
        "BEE Standards and Labelling Programme",
        "Bureau of Energy Efficiency, Government of India",
        BEE_LABELS
      )
    ],

    lastVerifiedAt: VERIFIED_DATE,

    disclaimer:
      "This record relates to electric water heater labelling and must not be confused with a solar water heater subsidy.",

    isPublished: true,
    order: 7
  },


  // ==========================================
  // 8. BEE SOLAR WATER HEATER LABEL
  // ==========================================

  {
    schemeCode: "IN-BEE-SOLAR-WATER-HEATER-LABEL",

    programName: "BEE Solar Water Heater Voluntary Labelling",

    slug: "bee-solar-water-heater-labelling",

    authority: "Bureau of Energy Efficiency, Government of India",

    programType: "energy_label",
    programStatus: "information_only",
    applicationStatus: "not_applicable",

    summary:
      "BEE lists Solar Water Heaters under its voluntary appliance labelling category.",

    description:
      "BEE's Standards and Labelling page lists Solar Water Heaters as a voluntary appliance category. This entry provides product information and does not establish a residential purchase subsidy.",

    serviceSlugs: ["hot-water"],

    jurisdiction: {
      country: "India",
      states: []
    },

    benefit: {
      type: "energy_label",
      currency: "INR",

      notes:
        "Voluntary energy-efficiency labelling information only; no cash subsidy amount is claimed."
    },

    sourceDocuments: [
      makeSource(
        "BEE Standards and Labelling Programme",
        "Bureau of Energy Efficiency, Government of India",
        BEE_LABELS
      )
    ],

    lastVerifiedAt: VERIFIED_DATE,

    disclaimer:
      "Voluntary labelling is not a government cash rebate.",

    isPublished: true,
    order: 8
  }

];


// ==========================================
// SEED REBATES
// ==========================================

const seedRebates = async () => {
  try {
    await connectDB();

    for (const rebate of rebates) {
      await Rebate.updateOne(
        { slug: rebate.slug },
        { $set: rebate },
        {
          upsert: true,
          runValidators: true
        }
      );

      console.log(`Saved: ${rebate.programName}`);
    }

    const total = await Rebate.countDocuments();

    console.log("\nGovernment rebate data saved successfully!");
    console.log(`Total rebate records in database: ${total}`);

  } catch (error) {
    console.error("Rebate seeding failed:", error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
};

seedRebates();
