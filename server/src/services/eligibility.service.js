
const evaluateRule = (rule, userData) => {
  const actualValue = userData[rule.key];
  const expectedValue = rule.value;

  // Required field missing
  if (
    rule.required &&
    (actualValue === undefined ||
      actualValue === null ||
      actualValue === "")
  ) {
    return {
      passed: false,
      reason: `${rule.label} is required.`,
    };
  }

  // Optional field missing
  if (
    actualValue === undefined ||
    actualValue === null ||
    actualValue === ""
  ) {
    return {
      passed: true,
      reason: "Optional field not provided.",
    };
  }

  let passed = false;

  switch (rule.operator) {
    case "equals":
      passed = actualValue === expectedValue;
      break;

    case "notEquals":
      passed = actualValue !== expectedValue;
      break;

    case "in":
      passed =
        Array.isArray(expectedValue) &&
        expectedValue.includes(actualValue);
      break;

    case "notIn":
      passed =
        Array.isArray(expectedValue) &&
        !expectedValue.includes(actualValue);
      break;

    case "lte":
      passed = Number(actualValue) <= Number(expectedValue);
      break;

    case "gte":
      passed = Number(actualValue) >= Number(expectedValue);
      break;

    case "onOrAfter":
      passed =
        new Date(actualValue).getTime() >=
        new Date(expectedValue).getTime();
      break;

    case "isTrue":
      passed = actualValue === true;
      break;

    case "isFalse":
      passed = actualValue === false;
      break;

    default:
      return {
        passed: false,
        reason: `Unsupported rule operator: ${rule.operator}`,
      };
  }

  return {
    passed,
    reason: passed
      ? `${rule.label} condition passed.`
      : `${rule.label} condition not satisfied.`,
  };
};


const checkEligibility = (rebate, userData) => {
  const rules = rebate.eligibilityRules || [];

  const results = rules.map((rule) => ({
    key: rule.key,
    label: rule.label,
    required: rule.required,
    ...evaluateRule(rule, userData),
  }));

  const failedRules = results.filter(
    (result) => !result.passed
  );

  let eligibilityStatus = "not_assessable";
  let eligible = null;

  if (rules.length > 0) {
    eligible = failedRules.length === 0;
    eligibilityStatus = eligible
      ? "eligible"
      : "not_eligible";
  }

  return {
    rebateId: rebate._id,
    programName: rebate.programName,
    slug: rebate.slug,
    eligibilityStatus,
    eligible,
    applicationStatus: rebate.applicationStatus,
    programStatus: rebate.programStatus,
    totalRules: results.length,
    passedRules: results.length - failedRules.length,
    failedRules: failedRules.length,
    ruleResults: results,
    disclaimer: rebate.disclaimer,
  };
};


module.exports = {
  evaluateRule,
  checkEligibility,
};
