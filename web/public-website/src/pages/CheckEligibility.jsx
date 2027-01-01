import { useState } from "react";
import { apiPost } from "@sunnext/shared-ui";
import "./CheckEligibility.css";

const initialForm = {
  state: "Gujarat",
  consumerType: "residential",
  installedCapacityKw: "",
  cumulativeCapacityKw: "",
  commissionedDate: "",
  gridConnected: false,
  validConsumerAccount: false,
  dcrCompliant: false,
};

function CheckEligibility() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [summary, setSummary] = useState(null);

  // Handle input and checkbox changes
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Submit eligibility form
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setResults([]);
    setSummary(null);

    const installedCapacity = Number(formData.installedCapacityKw);
    const cumulativeCapacity = Number(formData.cumulativeCapacityKw);

    if (
      formData.installedCapacityKw === "" ||
      !Number.isFinite(installedCapacity) ||
      installedCapacity <= 0
    ) {
      setError("Please enter a valid installed capacity.");
      return;
    }

    if (
      formData.cumulativeCapacityKw === "" ||
      !Number.isFinite(cumulativeCapacity) ||
      cumulativeCapacity < 0
    ) {
      setError("Please enter a valid cumulative capacity.");
      return;
    }

    if (!formData.commissionedDate) {
      setError("Please select the commissioning date.");
      return;
    }

    const payload = {
      ...formData,
      installedCapacityKw: installedCapacity,
      cumulativeCapacityKw: cumulativeCapacity,
    };

    try {
      setLoading(true);

      const response = await apiPost("/api/public/eligibility/check", payload);

      const responseData = response?.data || response;

      const programResults =
        responseData?.results ||
        responseData?.eligibilityResults ||
        responseData?.programs ||
        [];

      setResults(programResults);

      setSummary(
        responseData?.summary || {
          totalPrograms: responseData?.totalPrograms ?? programResults.length,
          eligibleCount:
            responseData?.eligibleCount ??
            programResults.filter(
              (item) => item.eligibilityStatus === "eligible",
            ).length,
          notEligibleCount:
            responseData?.notEligibleCount ??
            programResults.filter(
              (item) => item.eligibilityStatus === "not_eligible",
            ).length,
          notAssessableCount:
            responseData?.notAssessableCount ??
            programResults.filter(
              (item) => item.eligibilityStatus === "not_assessable",
            ).length,
        },
      );

      if (!programResults.length) {
        setError(
          responseData?.message ||
            "Eligibility results were not found in the API response.",
        );
      }
    } catch (err) {
      setError(err.message || "Unable to check eligibility. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "eligible":
        return "Eligible";
      case "not_eligible":
        return "Not Eligible";
      default:
        return "Not Assessable";
    }
  };

  const getApplicationStatusLabel = (status) => {
    const statusLabels = {
      open: "Applications Open",

      paused: "Applications Currently Paused",

      ula_only_or_state_allocations: "Currently Limited to State Allocations",

      check_with_authority: "Please Confirm with Your Electricity Provider",

      not_applicable: "Not Applicable",
    };

    return statusLabels[status] || "Please Check with the Relevant Authority";
  };

  return (
    <main className="eligibility-page">
      {/* Hero Section */}
      <section className="eligibility-hero">
        <span>SUNNEXT ELIGIBILITY CHECKER</span>

        <h1>Check Your Solar Rebate Eligibility</h1>

        <p>
          Enter your electricity connection and solar installation details to
          check which government programs may apply to your situation.
        </p>
      </section>

      {/* Eligibility Form */}
      <section className="eligibility-section">
        <div className="eligibility-container">
          <div className="eligibility-heading">
            <h2>Customer Information</h2>
            <p>
              Please provide accurate information to check the available
              programs.
            </p>
          </div>

          <form className="eligibility-form" onSubmit={handleSubmit}>
            {/* State */}
            <div className="eligibility-field">
              <label htmlFor="state">State</label>

              <select
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
              >
                <option value="Gujarat">Gujarat</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Rajasthan">Rajasthan</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Consumer Type */}
            <div className="eligibility-field">
              <label htmlFor="consumerType">Consumer Type</label>

              <select
                id="consumerType"
                name="consumerType"
                value={formData.consumerType}
                onChange={handleChange}
                required
              >
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="industrial">Industrial</option>
                <option value="ghs_rwa_common_facility">
                  GHS / RWA Common Facility
                </option>
              </select>
            </div>

            {/* Installed Capacity */}
            <div className="eligibility-field">
              <label htmlFor="installedCapacityKw">
                Installed Solar Capacity (kW)
              </label>

              <input
                type="number"
                id="installedCapacityKw"
                name="installedCapacityKw"
                min="0.1"
                step="0.01"
                placeholder="Example: 2"
                value={formData.installedCapacityKw}
                onChange={handleChange}
                required
              />
            </div>

            {/* Cumulative Capacity */}
            <div className="eligibility-field">
              <label htmlFor="cumulativeCapacityKw">
                Cumulative Solar Capacity (kW)
              </label>

              <input
                type="number"
                id="cumulativeCapacityKw"
                name="cumulativeCapacityKw"
                min="0"
                step="0.01"
                placeholder="Example: 2"
                value={formData.cumulativeCapacityKw}
                onChange={handleChange}
                required
              />
            </div>

            {/* Commissioning Date */}
            <div className="eligibility-field eligibility-full-width">
              <label htmlFor="commissionedDate">
                Solar System Commissioning Date
              </label>

              <input
                type="date"
                id="commissionedDate"
                name="commissionedDate"
                value={formData.commissionedDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Boolean Fields */}
            <div className="eligibility-field eligibility-full-width">
              <label>Solar Installation Information</label>

              <div className="eligibility-checkboxes">
                <label className="eligibility-checkbox">
                  <input
                    type="checkbox"
                    name="gridConnected"
                    checked={formData.gridConnected}
                    onChange={handleChange}
                  />
                  Grid Connected
                </label>

                <label className="eligibility-checkbox">
                  <input
                    type="checkbox"
                    name="validConsumerAccount"
                    checked={formData.validConsumerAccount}
                    onChange={handleChange}
                  />
                  Valid Electricity Consumer Account
                </label>

                <label className="eligibility-checkbox">
                  <input
                    type="checkbox"
                    name="dcrCompliant"
                    checked={formData.dcrCompliant}
                    onChange={handleChange}
                  />
                  DCR Compliant Solar Modules
                </label>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div
                className="eligibility-message eligibility-error"
                role="alert"
              >
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="eligibility-submit"
              disabled={loading}
            >
              {loading ? "Checking Eligibility..." : "Check My Eligibility"}
            </button>
          </form>

          {/* Results */}
          {results.length > 0 && (
            <section className="eligibility-results">
              <h2>Eligibility Results</h2>

              {/* Summary */}

              {/* Summary */}
              {summary && (
                <div className="eligibility-summary">
                  <div className="eligibility-summary-card">
                    <strong>{summary.totalPrograms ?? results.length}</strong>
                    <span>Total Programs</span>
                  </div>

                  <div className="eligibility-summary-card">
                    <strong>{summary.eligibleCount ?? 0}</strong>
                    <span>Eligible</span>
                  </div>

                  <div className="eligibility-summary-card">
                    <strong>{summary.notEligibleCount ?? 0}</strong>
                    <span>Not Eligible</span>
                  </div>

                  <div className="eligibility-summary-card">
                    <strong>{summary.notAssessableCount ?? 0}</strong>
                    <span>Not Assessable</span>
                  </div>
                </div>
              )}

              {/* Individual Program Results */}
              {results.map((item) => (
                <article
                  className="eligibility-result-card"
                  key={item.rebateId || item.slug}
                >
                  <h3>{item.programName}</h3>

                  <p>
                    Status:{" "}
                    <strong>{getStatusLabel(item.eligibilityStatus)}</strong>
                  </p>

                  <p>
                    Conditions passed: {item.passedRules ?? 0}
                    {" / "}
                    {item.totalRules ?? 0}
                  </p>

                  {item.ruleResults?.length > 0 && (
                    <ul>
                      {item.ruleResults.map((rule, index) => (
                        <li key={`${rule.key}-${index}`}>
                          {rule.passed ? "✓" : "✗"} {rule.reason}
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.disclaimer && <p>{item.disclaimer}</p>}

                  <p>
                    <strong>Application Status:</strong>{" "}
                    {getApplicationStatusLabel(item.applicationStatus)}
                  </p>
                </article>
              ))}

              <div className="eligibility-disclaimer">
                <strong>Important Notice:</strong> These results are an initial
                eligibility assessment based on the information provided. They
                are not an official government approval or guarantee of subsidy.
                Application availability and final eligibility must be confirmed
                with the relevant authority.
              </div>
            </section>
          )}
        </div>
      </section>
    </main>
  );
}

export default CheckEligibility;
