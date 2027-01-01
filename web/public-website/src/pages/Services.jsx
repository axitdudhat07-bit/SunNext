import { useEffect, useState } from "react";

import {
  Header,
  Footer,
  Button,
  Input,
  apiGet,
  apiPost
} from "@sunnext/shared-ui";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  message: ""
};

const iconMap = {
  "solar-panel": "☀️",
  "battery-charging": "🔋",
  "air-vent": "❄️",
  waves: "〰️",
  lightbulb: "💡"
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    ...INITIAL_FORM
  });

  const [submitting, setSubmitting] = useState(false);

  const [submitStatus, setSubmitStatus] = useState({
    type: "",
    message: ""
  });

  // Fetch Services from MongoDB API
  const loadServices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiGet(
        "/api/public/pages?page=services"
      );

      if (!response.success) {
        throw new Error(
          response.message || "Unable to load services."
        );
      }

      setServices(response.data.services || []);

    } catch (err) {
      console.error("Services API Error:", err);

      setError(
        err.message || "Something went wrong."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  // Handle Form Inputs
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitStatus({
      type: "",
      message: ""
    });
  };

  // Submit Enquiry
  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitting(true);

    setSubmitStatus({
      type: "",
      message: ""
    });

    try {
      const response = await apiPost(
        "/api/public/enquiries",
        {
          ...formData,
          sourcePage: "services"
        }
      );

      if (!response.success) {
        throw new Error(
          response.message || "Unable to submit enquiry."
        );
      }

      setSubmitStatus({
        type: "success",
        message: response.message
      });

      setFormData({
        ...INITIAL_FORM
      });

    } catch (err) {
      setSubmitStatus({
        type: "error",
        message: err.message
      });

    } finally {
      setSubmitting(false);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="home-status">
        <div className="loader"></div>
        <h2>Loading SunNext Services...</h2>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="home-status">
        <h2>Unable to Load Services</h2>
        <p>{error}</p>

        <Button onClick={loadServices}>
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="sunnext-services-page">

      {/* Header */}
      <Header
        brandName="SunNext"
        navItems={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "About", href: "/#about" }
        ]}
        ctaLabel="Get a Quote"
        ctaHref="#services-enquiry"
      />

      <main>

        {/* Services Hero Banner */}
        <section className="services-hero">

          <div>
            <span>POWERING A BETTER FUTURE</span>

            <h1>
              Our Energy & Smart Living Solutions
            </h1>

            <p>
              Discover innovative energy solutions
              designed for modern homes and businesses.
            </p>

            <a
              href="#all-services"
              className="services-hero-button"
            >
              Explore Our Services →
            </a>
          </div>

          <div className="services-hero-art">
            <span>☀️</span>
            <h2>Clean Energy</h2>
            <p>Smarter Living</p>
          </div>

        </section>

        {/* Services Content */}
        <section
          className="services-content"
          id="all-services"
        >

          <div className="services-heading">

            <span>WHAT WE OFFER</span>

            <h2>Explore Our Services</h2>

            <p>
              Find the right energy solution
              for your requirements.
            </p>

          </div>

          <div className="services-grid">

            {services.map((service) => (

              <article
                className="services-card"
                key={service._id}
              >

                {service.image ? (
                  <img
                    src={service.image}
                    alt={service.name}
                    className="services-card-image"
                  />
                ) : (
                  <div className="services-card-icon">
                    {iconMap[service.icon] || "✦"}
                  </div>
                )}

                <h3>{service.name}</h3>

                <p>{service.description}</p>

                {service.features?.length > 0 && (

                  <ul>
                    {service.features.map((feature, index) => (
                      <li key={index}>
                        ✓ {feature}
                      </li>
                    ))}
                  </ul>

                )}

                <a
                  href="#services-enquiry"
                  className="service-enquire-link"
                  onClick={() => {
                    setFormData((previous) => ({
                      ...previous,
                      service: service.name
                    }));
                  }}
                >
                  Enquire Now →
                </a>

              </article>

            ))}

          </div>

        </section>

        {/* Services Enquiry Form */}
        <section
          className="services-enquiry-section"
          id="services-enquiry"
        >

          <div className="services-enquiry-container">

            <div className="services-heading">

              <span>GET IN TOUCH</span>

              <h2>Request a Service Consultation</h2>

              <p>
                Select your preferred service
                and send us your enquiry.
              </p>

            </div>

            <form
              className="enquiry-form"
              onSubmit={handleSubmit}
            >

              <div className="enquiry-fields">

                <Input
                  label="Full Name"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                />

                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={254}
                  autoComplete="email"
                />

                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  pattern="[+]?[0-9\s()-]{7,20}"
                  maxLength={20}
                  autoComplete="tel"
                  inputMode="tel"
                />

                <div className="sunnext-input-group">

                  <label htmlFor="service">
                    Select Service *
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Choose a service
                    </option>

                    {services.map((service) => (
                      <option
                        key={service._id}
                        value={service.name}
                      >
                        {service.name}
                      </option>
                    ))}

                  </select>

                </div>

              </div>

              <Input
                label="Message (Optional)"
                name="message"
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={handleChange}
                multiline
                maxLength={1000}
              />

              {submitStatus.type === "success" && (
                <div
                  className="form-message form-success"
                  role="status"
                  aria-live="polite"
                >
                  ✓ {submitStatus.message}
                </div>
              )}

              {submitStatus.type === "error" && (
                <div
                  className="form-message form-error"
                  role="alert"
                >
                  {submitStatus.message}
                </div>
              )}

              <Button
                type="submit"
                loading={submitting}
                disabled={submitting}
              >
                Submit Enquiry
              </Button>

              <p className="form-note">
                Fields marked with * are required.
              </p>

            </form>

          </div>

        </section>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}