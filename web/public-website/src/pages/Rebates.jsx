
import { useEffect, useState } from "react";

import {
  Header,
  Footer,
  apiGet
} from "@sunnext/shared-ui";

import "./Rebates.css";

const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return "";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
};

const applicationStatusLabels = {
  open: "Applications Open",
  paused: "Applications Paused",
  ula_only_or_state_allocations:
    "Limited to State / ULA Allocations",
  check_with_authority: "Confirm with Authority",
  not_applicable: "Not Applicable"
};

const typeLabels = {
  central_subsidy: "Central Government Subsidy",
  state_top_up: "Gujarat State Subsidy",
  fee_waiver: "Government Fee Waiver",
  conditional_component: "Scheme Information",
  energy_label: "Energy Efficiency Information"
};

function getBenefitText(benefit) {
  if (!benefit) return "Refer to official scheme information.";

  if (benefit.type === "direct_subsidy") {
    return `Maximum Central CFA: ${formatCurrency(
      benefit.maximumAmount
    )}`;
  }

  if (benefit.type === "state_top_up") {
    return `Applicable capacity limit: ${
      benefit.maximumCapacityKw
    } kWp`;
  }

  if (benefit.type === "fee_waiver") {
    return `Specified charge waiver: ${formatCurrency(
      benefit.fixedAmount
    )}`;
  }

  return benefit.notes || "Refer to programme details.";
}

export default function Rebates() {
  const [rebates, setRebates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRebates = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiGet(
          "/api/public/pages?page=rebates"
        );

        if (!response.success) {
          throw new Error(
            response.message || "Unable to load rebate information."
          );
        }

        setRebates(response.data.rebates || []);

      } catch (err) {
        console.error("Rebates API Error:", err);

        setError(
          err.message || "Something went wrong."
        );

      } finally {
        setLoading(false);
      }
    };

    loadRebates();
  }, []);

  if (loading) {
    return (
      <div className="home-status">
        <div className="loader"></div>
        <h2>Loading Government Rebate Information...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-status">
        <h2>Unable to Load Rebate Information</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="rebates-page">

      <Header
        brandName="SunNext"
        navItems={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Rebates", href: "/rebates" },
          { label: "About", href: "/#about" }
        ]}
        ctaLabel="Check Eligibility"
        ctaHref="/check-eligibility"
      />

      <main>

        {/* Hero Section */}
        <section className="rebates-hero">

          <span>GOVERNMENT SCHEMES & BENEFITS</span>

          <h1>
            Solar Subsidies & Energy Benefits
          </h1>

          <p>
            Explore available government programmes,
            rooftop solar subsidies and energy-efficiency
            information.
          </p>

          <a href="/check-eligibility">
            Check Your Eligibility →
          </a>

        </section>

        {/* Important Notice */}
        <section className="rebates-notice">

          <h2>Important Application Update</h2>

          <p>
            Fresh non-ULA PM Surya Ghar applications were
            reported paused in the PIB update dated
            18 December 2026. Availability may depend on
            State / ULA allocations and newly released slots.
            Confirm current availability through the official
            portal before applying.
          </p>

        </section>

        {/* Rebate Cards */}
        <section className="rebates-content">

          <div className="rebates-heading">

            <span>EXPLORE PROGRAMMES</span>

            <h2>Government Rebates & Information</h2>

            <p>
              Information fetched directly from the SunNext
              government programme database.
            </p>

          </div>

          <div className="rebates-grid">

            {rebates.map((rebate) => (

              <article
                className="rebate-card"
                key={rebate._id}
              >

                <div className="rebate-card-top">

                  <span className="rebate-type">
                    {typeLabels[rebate.programType] ||
                      rebate.programType}
                  </span>

                  <span className="rebate-status">
                    {applicationStatusLabels[
                      rebate.applicationStatus
                    ] || rebate.applicationStatus}
                  </span>

                </div>

                <h3>{rebate.programName}</h3>

                <p className="rebate-summary">
                  {rebate.summary}
                </p>

                <div className="rebate-benefit">

                  <span>Benefit / Information</span>

                  <h4>
                    {getBenefitText(rebate.benefit)}
                  </h4>

                </div>

                <p className="rebate-description">
                  {rebate.description}
                </p>

                {rebate.benefit?.formula && (
                  <div className="rebate-formula">
                    <strong>Calculation:</strong>
                    <p>{rebate.benefit.formula}</p>
                  </div>
                )}

                {rebate.availabilityNote && (
                  <div className="rebate-availability">
                    <strong>Availability Note</strong>
                    <p>{rebate.availabilityNote}</p>
                  </div>
                )}

                {rebate.conditions?.length > 0 && (
                  <div className="rebate-details">

                    <h4>Conditions</h4>

                    <ul>
                      {rebate.conditions.map((condition, index) => (
                        <li key={index}>{condition}</li>
                      ))}
                    </ul>

                  </div>
                )}

                {rebate.exclusions?.length > 0 && (
                  <div className="rebate-details">

                    <h4>Exclusions</h4>

                    <ul>
                      {rebate.exclusions.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>

                  </div>
                )}

                {rebate.applicationSteps?.length > 0 && (
                  <div className="rebate-details">

                    <h4>Application Steps</h4>

                    <ol>
                      {rebate.applicationSteps.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>

                  </div>
                )}

                {rebate.sourceDocuments?.length > 0 && (
                  <div className="rebate-sources">

                    <h4>Official Sources</h4>

                    {rebate.sourceDocuments.map((source, index) => (

                      <a
                        key={index}
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {source.title} ↗
                      </a>

                    ))}

                  </div>
                )}

                <p className="rebate-disclaimer">
                  {rebate.disclaimer}
                </p>

                <p className="rebate-authority">
                  Authority: {rebate.authority}
                </p>

              </article>

            ))}

          </div>

        </section>

      </main>

      <Footer />

    </div>
  );
}
