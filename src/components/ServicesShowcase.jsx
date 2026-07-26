import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { servicesData } from "../data/servicesData";
import gsap from "gsap";

const ServicesShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // GSAP entrance animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            if (headerRef.current) {
              tl.fromTo(
                headerRef.current.children,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 }
              );
            }

            const validCards = cardsRef.current.filter(Boolean);
            if (validCards.length > 0) {
              tl.fromTo(
                validCards,
                { opacity: 0, y: 50, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
                "-=0.4"
              );
            }

            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-rotate active card every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % servicesData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="services-showcase" id="services" ref={sectionRef}>
      {/* SECTION HEADER */}
      <div className="showcase-header" ref={headerRef}>
        <span className="showcase-label">Our Services</span>
        <h2 className="showcase-title">
          End-to-End <span>Digital Solutions</span>
        </h2>
        <p className="showcase-subtitle">
          From concept to launch, Nivion Tech delivers comprehensive Web Development,
          App Development, UI/UX Design, and AI & Data Solutions to transform your business.
        </p>
      </div>

      {/* INTERACTIVE ACCORDION CARDS */}
      <div className="showcase-grid">
        {servicesData.map((service, index) => (
          <div
            className={`showcase-card ${activeIndex === index ? "active" : ""}`}
            key={service.id}
            ref={(el) => (cardsRef.current[index] = el)}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
          >
            {/* CARD IMAGE (visible when active) */}
            <div className="showcase-card-image">
              <img src={service.img} alt={service.title} loading="lazy" />
              <div className="showcase-card-overlay" />
            </div>

            {/* CARD CONTENT */}
            <div className="showcase-card-content">
              <div className="showcase-card-top">
                <span className="showcase-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="showcase-card-icon">{service.icon}</span>
              </div>

              <h3 className="showcase-card-title">{service.title}</h3>

              <p className="showcase-card-desc">{service.shortDesc}</p>

              <Link
                to={`/services/${service.id}`}
                className="showcase-cta"
              >
                Explore Service
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>

            {/* COLLAPSED STATE: Vertical title */}
            <div className="showcase-card-collapsed">
              <span className="showcase-collapsed-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="showcase-collapsed-icon">{service.icon}</span>
              <h4 className="showcase-collapsed-title">{service.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesShowcase;
