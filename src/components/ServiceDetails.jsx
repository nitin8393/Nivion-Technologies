import React, { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { servicesData } from "../data/servicesData";
import gsap from "gsap";

// Import sub-service card images
import subImg1 from "../assets/subservice_1.png";
import subImg2 from "../assets/subservice_2.png";
import subImg3 from "../assets/subservice_3.png";
import subImg4 from "../assets/subservice_4.png";
import subImg5 from "../assets/subservice_5.png";
import subImg6 from "../assets/subservice_6.png";

const subServiceImages = [subImg1, subImg2, subImg3, subImg4, subImg5, subImg6];

const ServiceDetails = ({ service: serviceProp }) => {
  const { serviceId } = useParams();
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const cardsRef = useRef([]);

  // If a prop is passed, use it; otherwise, look it up by URL parameter
  const service = serviceProp || servicesData.find((s) => s.id === serviceId);

  // Scroll to top when this details page is rendered
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  // GSAP Entrance Animations
  useEffect(() => {
    if (!service) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Hero animation
    if (heroRef.current) {
      tl.fromTo(
        heroRef.current.querySelectorAll(".sd-hero-animate"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.15 }
      );
    }

    // Content section animation
    if (contentRef.current) {
      tl.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12 },
        "-=0.3"
      );
    }

    // Cards stagger animation
    const validCards = cardsRef.current.filter(Boolean);
    if (validCards.length > 0) {
      tl.fromTo(
        validCards,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" },
        "-=0.3"
      );
    }
  }, [service, serviceId]);

  if (!service) {
    return (
      <div className="sd-page" style={{ padding: "200px 20px", textAlign: "center" }}>
        <h2 style={{ color: "var(--white)", fontSize: "36px", marginBottom: "16px" }}>
          Service <span style={{ color: "var(--primary)" }}>Not Found</span>
        </h2>
        <p style={{ color: "var(--gray)", marginBottom: "30px" }}>
          The requested service does not exist or has been moved.
        </p>
        <Link to="/" className="sd-cta-btn">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="sd-page">
      {/* ========== HERO SECTION ========== */}
      <section className="sd-hero" ref={heroRef}>
        <div className="sd-hero-bg">
          <img src={service.img} alt={service.title} />
          <div className="sd-hero-overlay" />
        </div>
        <div className="sd-hero-content">
          <h1 className="sd-hero-animate">{service.title}<br />Services</h1>
          <p className="sd-hero-animate">{service.shortDesc}</p>
          <div className="sd-hero-icon sd-hero-animate">{service.icon}</div>
        </div>
      </section>

      {/* ========== CONTENT SECTION ========== */}
      <section className="sd-content" ref={contentRef}>
        <div className="sd-content-main">
          <div className="sd-content-text">
            <p className="sd-content-intro">
              Our <strong>{service.title}</strong> services {service.description.toLowerCase().substring(0, 200)}
            </p>
            <h2 className="sd-content-heading">
              {service.para.split(" ").slice(0, 3).join(" ")}{" "}
              <strong>{service.title}<br />Services</strong>
            </h2>
          </div>
          <div className="sd-content-image">
            <img src={service.img} alt={service.title} />
          </div>
        </div>
      </section>

      {/* ========== SUB-SERVICES GRID ========== */}
      <section className="sd-services-section">
        <div className="sd-services-header">
          <span className="sd-services-label">Our Services</span>
          <h2 className="sd-services-title">
            End-to-End IT Services for {service.title}
          </h2>
          <p className="sd-services-desc">
            We offer a comprehensive suite of {service.title.toLowerCase()} services designed to help businesses transform their operations,
            improve efficiency, and drive meaningful results through innovative technology solutions.
          </p>
        </div>

        <div className="sd-cards-grid">
          {service.features.map((feature, idx) => (
            <div
              className="sd-feature-card"
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
            >
              <div className="sd-feature-card-bg">
                <img
                  src={subServiceImages[idx % subServiceImages.length]}
                  alt={feature}
                  loading="lazy"
                />
                <div className="sd-feature-card-overlay" />
              </div>
              <div className="sd-feature-card-content">
                <h3>{feature}</h3>
                <div className="sd-feature-card-arrow">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M17 7H7M17 7V17"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== BOTTOM CTA SECTION ========== */}
      <section className="sd-cta-section">
        <div className="sd-cta-inner">
          <div className="sd-cta-text">
            <h3>Have an Idea?</h3>
            <h2>Let's Build & Scale it!</h2>
            <p>Let's explore ways to increase efficiency. Consult with our experts.</p>
          </div>
          <Link to="/contact" className="sd-cta-btn">
            Start with Us
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
        <p className="sd-cta-email">contact@niviontech.com</p>
      </section>
    </div>
  );
};

export default ServiceDetails;
