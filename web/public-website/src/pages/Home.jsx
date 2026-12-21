import { useEffect, useState } from "react";

import {
  Header,
  Footer,
  Button,
  Dialog,
  Input,
  apiGet,
  apiPost,
} from "@sunnext/shared-ui";

const iconMap = {
  "solar-panel": "☀",
  "battery-charging": "🔋",
  "air-vent": "❄",
  waves: "≈",
  lightbulb: "💡",
};
const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};
export default function Home() {
  const [home, setHome] = useState(null);
  const [offerOpen, setOfferOpen] = useState(false);

  const [showInstallBanner, setShowInstallBanner] = useState(false);

  const [installDismissed, setInstallDismissed] = useState(false);
  const [formData, setFormData] = useState({
    ...INITIAL_FORM,
  });

  const [submitting, setSubmitting] = useState(false);

  const [submitStatus, setSubmitStatus] = useState({
    type: "",
    message: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Show offer popup after 30 seconds
  useEffect(() => {
    if (!home?.offers?.length) {
      return;
    }

    const timer = window.setTimeout(() => {
      setOfferOpen(true);
    }, 3000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [home]);

  // Show install app banner after scrolling
  useEffect(() => {
    if (!home?.installApp?.enabled) {
      return;
    }

    const handleScroll = () => {
      if (window.scrollY >= 300) {
        setShowInstallBanner(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [home?.installApp?.enabled]);

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Clear previous message when user edits
    setSubmitStatus({
      type: "",
      message: "",
    });
  };

  const handleEnquirySubmit = async (event) => {
    event.preventDefault();

    setSubmitting(true);

    setSubmitStatus({
      type: "",
      message: "",
    });

    try {
      const response = await apiPost("/api/public/enquiries", {
        ...formData,
        sourcePage: "home",
      });

      if (!response.success) {
        throw new Error(response.message || "Unable to submit enquiry.");
      }

      setSubmitStatus({
        type: "success",
        message:
          response.message || "Your enquiry has been submitted successfully!",
      });

      // Clear form after successful submission
      setFormData({
        ...INITIAL_FORM,
      });
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Fetch homepage data from backend
  const loadHome = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiGet("/api/public/pages");

      if (!response.success || !response.data) {
        throw new Error("Unable to load homepage content.");
      }

      setHome(response.data);
    } catch (err) {
      console.error("Homepage API Error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Load data when page opens
  useEffect(() => {
    loadHome();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="home-status">
        <div className="loader"></div>
        <h2>Loading SunNext...</h2>
        <p>Please wait while we load our website.</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="home-status">
        <h2>Unable to Load Website</h2>
        <p>{error}</p>

        <Button onClick={loadHome}>Try Again</Button>
      </div>
    );
  }

  // Not Found State
  if (!home || !home.isPublished) {
    return (
      <div className="home-status">
        <h2>Homepage Not Available</h2>
        <p>Please visit again later.</p>
      </div>
    );
  }

  const hero = home.hero || {};

  const sections = [...(home.sections || [])]
    .filter((section) => section.isActive !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const activeOffer = home.offers?.find((offer) => offer.isActive);

  const installApp = home.installApp || {};

  return (
    <div className="sunnext-home">
      {/* Header */}
      <Header
        brandName="SunNext"
        navItems={[
          { label: "Home", href: "/" },
          { label: "About", href: "/#about" },
          { label: "Services", href: "/services" },
          { label: "Enquiry", href: "/#enquiry" },
        ]}
        ctaLabel="Get a Quote"
        ctaHref="/#enquiry"
      />

      <main>
        {/* Hero Section */}
        <section className="hero-section" id="top">
          <div className="hero-content">
            <span className="hero-eyebrow">
              {hero.eyebrow || "WELCOME TO SUNNEXT"}
            </span>

            <h1>{hero.title || "Clean Energy. Smarter Living."}</h1>

            <p>{hero.subtitle || "Discover modern energy solutions."}</p>

            <a
              href={hero.primaryButtonLink || "#services"}
              className="hero-button"
            >
              {hero.primaryButtonText || "Explore Services"}
              <span> → </span>
            </a>
          </div>

          <div className="hero-visual">
            {hero.image ? (
              <img src={hero.image} alt="SunNext solar energy solutions" />
            ) : (
              <div className="solar-illustration">
                <div className="sun-circle">☀</div>

                <div className="solar-house">
                  <div className="house-roof"></div>
                  <div className="solar-grid">
                    {Array.from({ length: 9 }, (_, index) => (
                      <div key={index}></div>
                    ))}
                  </div>
                </div>

                <p>Powering a brighter tomorrow</p>
              </div>
            )}
          </div>
        </section>

        {/* Small Information Strip */}
        <section className="feature-strip">
          <div>
            <span>☀</span>
            Clean Energy
          </div>

          <div>
            <span>⌂</span>
            Smart Living
          </div>

          <div>
            <span>♻</span>
            Better Future
          </div>
        </section>

        {/* Dynamic Sections from MongoDB */}
        {sections.map((section) => {
          const isSolutions = section.key === "solutions";

          const sectionId = isSolutions ? "services" : section.key;

          return (
            <section
              key={section._id || section.key}
              id={sectionId}
              className={isSolutions ? "solutions-section" : "about-section"}
            >
              <div className="section-heading">
                <span className="section-label">{section.subtitle}</span>

                <h2>{section.title}</h2>

                <p>{section.description}</p>
              </div>

              {section.image && (
                <img
                  src={section.image}
                  alt={section.title}
                  className="section-image"
                />
              )}

              {section.items?.length > 0 && (
                <div className="service-grid">
                  {section.items.map((item, index) => (
                    <article className="service-card" key={item._id || index}>
                      <div className="service-icon">
                        {iconMap[item.icon] || "✦"}
                      </div>

                      <h3>{item.title}</h3>

                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          );
        })}
        {/* Enquiry Form */}
        <section className="enquiry-section" id="enquiry">
          <div className="enquiry-container">
            <div className="enquiry-heading">
              <span>LET'S CONNECT</span>

              <h2>Get a Free Consultation</h2>

              <p>
                Tell us about your energy requirements. Our team will get in
                touch with you.
              </p>
            </div>

            <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
              <div className="enquiry-fields">
                {/* Full Name */}
                <Input
                  label="Full Name"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleFormChange}
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                />

                {/* Email */}
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  maxLength={254}
                  autoComplete="email"
                />

                {/* Phone */}
                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleFormChange}
                  required
                  pattern="[+]?[0-9\s()-]{7,20}"
                  maxLength={20}
                  autoComplete="tel"
                  inputMode="tel"
                />

                {/* Service */}
                <div className="sunnext-input-group">
                  <label htmlFor="service">
                    Select Service <span>*</span>
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="">Choose a service</option>

                    <option value="Solar Panels">Solar Panels</option>

                    <option value="Solar Batteries">Solar Batteries</option>

                    <option value="Smart Air-Conditioning">
                      Smart Air-Conditioning
                    </option>

                    <option value="Hot Water">Hot Water</option>

                    <option value="LED">LED</option>
                  </select>
                </div>
              </div>

              {/* Message - Optional */}
              <Input
                label="Message (Optional)"
                name="message"
                placeholder="Tell us more about your requirements..."
                value={formData.message}
                onChange={handleFormChange}
                multiline
                maxLength={1000}
              />

              {/* Success Message */}
              {submitStatus.type === "success" && (
                <div
                  className="form-message form-success"
                  role="status"
                  aria-live="polite"
                >
                  ✓ {submitStatus.message}
                </div>
              )}

              {/* Error Message */}
              {submitStatus.type === "error" && (
                <div className="form-message form-error" role="alert">
                  {submitStatus.message}
                </div>
              )}

              {/* Submit Button */}
              <Button type="submit" loading={submitting} disabled={submitting}>
                Submit Enquiry
              </Button>

              <p className="form-note">Fields marked with * are required.</p>
            </form>
          </div>
        </section>

        {/* Call To Action */}
        <section className="home-cta">
          <span>YOUR SMARTER ENERGY JOURNEY</span>

          <h2>Let's Build a Better Energy Future.</h2>

          <p>Explore SunNext solutions for your home and business.</p>

          <a href="#services" className="cta-button">
            Discover Our Solutions →
          </a>
        </section>
      </main>
      {/* Offer Popup */}
      <Dialog
        open={offerOpen && Boolean(activeOffer)}
        title={activeOffer?.title || "Special Offer"}
        onClose={() => setOfferOpen(false)}
      >
        <div className="offer-popup-content">
          {activeOffer?.image && (
            <img src={activeOffer.image} alt={activeOffer.title} />
          )}

          <p>{activeOffer?.description}</p>

          <a
            href={activeOffer?.buttonLink || "#enquiry"}
            className="offer-action"
            onClick={() => setOfferOpen(false)}
          >
            {activeOffer?.buttonText || "Enquire Now"}
          </a>
        </div>
      </Dialog>

      {/* Install App Banner */}
      {showInstallBanner && installApp.enabled && !installDismissed && (
        <aside className="install-app-banner">
          <div className="install-app-info">
            <strong>{installApp.title || "Install SunNext App"}</strong>

            <p>{installApp.description || "Explore SunNext on your mobile."}</p>

            {!installApp.androidUrl && !installApp.iosUrl && (
              <small>App download links coming soon.</small>
            )}
          </div>

          <div className="install-app-actions">
            {installApp.androidUrl && (
              <a
                href={installApp.androidUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Android App
              </a>
            )}

            {installApp.iosUrl && (
              <a
                href={installApp.iosUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                iOS App
              </a>
            )}

            <button
              type="button"
              aria-label="Close install banner"
              onClick={() => setInstallDismissed(true)}
            >
              ×
            </button>
          </div>
        </aside>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
