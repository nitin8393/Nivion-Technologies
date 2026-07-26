import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import brandLogo1 from "../assets/logo1.png";
import brandLogo2 from "../assets/logo2.png";
import brandLogo3 from "../assets/logo3.png";
import brandLogo4 from "../assets/logo4.png";
import brandLogo5 from "../assets/logo5.png";
import brandLogo6 from "../assets/logo6.png";
import heroBg from "../assets/Back-img.gif";

// Import other landing page components
import ServicesShowcase from "./ServicesShowcase";
import WhyUs from "./WhyUs";
import Animate from "./Animate";
import Testimonials from "./Testimonials";
import Portfolio from "./Portfolio";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleScrollToServices = () => {
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="home">
        {/* Background Image */}
        <div className="home-hero-bg">
          <img src={heroBg} alt="" />
          <div className="home-hero-overlay" />
        </div>

        <div className="home-content">
          <div className="home-rating">
            <h1>
              <span>★ ★ ★ ★ ☆</span> 4.5 Ratings
            </h1>
            <p>Trusted by 08+ Enterprise Clients</p>
          </div>

          <div className="home-text">
            <h1>
              AI-First Agency <br /> for Modern Brands
            </h1>
            <p>
              We merge cutting-edge AI systems with premium design aesthetics to elevate your 
              digital footprint and accelerate scaling.
            </p>
            <button className="primary-btn" onClick={handleScrollToServices}>
              View Services
            </button>
          </div>
        </div>

        {/* TRUSTED BRANDS LOGOS */}
        <div className="home-brands">
          <img src={brandLogo1} alt="Brand partner 1" />
          <img src={brandLogo2} alt="Brand partner 2" />
          <img src={brandLogo3} alt="Brand partner 3" />
          <img src={brandLogo4} alt="Brand partner 4" />
          <img src={brandLogo5} alt="Brand partner 5" />
          <img src={brandLogo6} alt="Brand partner 6" />
        </div>
      </section>

      {/* CORE SECTIONS SHOWN ON HOMEPAGE */}
      <ServicesShowcase />
      <Portfolio />
      <WhyUs />
      <Testimonials />
      <Animate />
    </>
  );
};

export default Home;
