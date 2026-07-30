import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { initScrollEffect } from './utils/scrollEffect';

import Nav from './components/Nav';
import Home from './components/Home';
import About from './components/About';
import ServicesPage from './components/ServicesPage';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import ServiceDetails from './components/ServiceDetails';
// import WhatsAppButton from './components/WhatsAppButton';
import AIChatbot from './components/AIChatbot';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} Nivion Tech. All rights reserved.</p>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  useEffect(() => {
    const cleanup = initScrollEffect();
    return cleanup;
  }, []);

  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>

        {/* NAVBAR */}
        <Nav />

        {/* PAGE BODY ROUTES */}
        <main style={{ flex: '1 0 auto', paddingTop: '75px', position: 'relative', zIndex: 2 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services/:serviceId" element={<ServiceDetails />} />
          </Routes>
        </main>

        {/* SHARED PREMIUM FOOTER */}
        <Footer />

        {/* STATIC FLOATING WHATSAPP BUTTON */}
        {/* <WhatsAppButton /> */}

        {/* STATIC FLOATING AI CHATBOT */}
        {/* <AIChatbot /> */}
      </div>
    </Router>
  );
};

export default App;