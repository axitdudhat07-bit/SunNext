import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { Header, Footer, Button, apiGet } from "@sunnext/shared-ui";

import "./ServiceDetail.css";

const iconMap = {
  "solar-panel": "☀️",
  "battery-charging": "🔋",
  "air-vent": "❄️",
  waves: "〰️",
  lightbulb: "💡",
};

export default function ServiceDetail() {
  const { slug } = useParams();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadService = async () => {
      try {
        setLoading(true);
        setError("");
        setService(null);
        const response = await apiGet(`/api/public/services/${slug}`);

        if (!response.success || !response.data.service) {
          throw new Error("Service not found.");
        }

        setService(response.data.service);
      } catch (err) {
        console.error("Service Detail API Error:", err);
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    loadService();
  }, [slug]);

  if (loading) {
    return (
      <div className="home-status">
        <div className="loader"></div>
        <h2>Loading Service Details...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-status">
        <h2>Unable to Load Service</h2>
        <p>{error}</p>

        <Link to="/services">Back to Services</Link>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      <Header
        brandName="SunNext"
        navItems={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "About", href: "/#about" },
        ]}
        ctaLabel="Get a Quote"
        ctaHref="/services#services-enquiry"
      />

      <main>
        {/* Hero Section */}
        <section className="service-detail-hero">
          <div className="service-detail-content">
            <span>OUR ENERGY SOLUTIONS</span>

            <h1>{service.name}</h1>

            <p>{service.description}</p>

            <Link
              to="/services#services-enquiry"
              className="service-detail-button"
            >
              Request a Consultation →
            </Link>
          </div>

          <div className="service-detail-art">
            {service.image ? (
              <img src={service.image} alt={service.name} />
            ) : (
              <span>{iconMap[service.icon] || "✦"}</span>
            )}
          </div>
        </section>

        {/* Service Information */}
        <section className="service-detail-information">
          <div className="service-detail-heading">
            <span>WHAT WE PROVIDE</span>

            <h2>Explore {service.name}</h2>

            <p>
              Discover the available solutions and consultation options from
              SunNext.
            </p>
          </div>

          <div className="service-detail-card">
            <h2>{service.name} Solutions</h2>

            <p>{service.description}</p>

            <h3>Our Service Features</h3>

            {service.features?.length > 0 ? (
              <ul>
                {service.features.map((feature, index) => (
                  <li key={index}>
                    <span>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Contact us for more information.</p>
            )}
          </div>
        </section>

        {/* Consultation CTA */}
        <section className="service-detail-cta">
          <span>GET STARTED WITH SUNNEXT</span>

          <h2>Interested in {service.name}?</h2>

          <p>
            Contact our team to discuss your requirements and available
            solutions.
          </p>

          <Link to="/services#services-enquiry">
            <Button>Request a Consultation</Button>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
