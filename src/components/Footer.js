import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    // The main footer now has a custom class 'main-footer'
    <footer className="main-footer text-light mt-5">
      <Container className="py-5">
        <Row>
          {/* --- Column 1: Brand Info --- */}
          <Col lg={4} md={12} className="mb-4 mb-lg-0">
            <h5 className="text-uppercase text-light fw-bold">MERN Estate</h5>
            {/* Use text-muted for the paragraph */}
            <p className="text-muted">
              Your trusted partner in finding the perfect property. We combine technology
              and expertise to make your real estate journey seamless.
            </p>
          </Col>

          {/* --- Column 2: Quick Links --- */}
          <Col lg={2} md={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase text-light fw-bold mb-3">Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="footer-link">Home</Link></li>
              <li className="mb-2"><Link to="/about" className="footer-link">About</Link></li>
              <li className="mb-2"><Link to="/properties" className="footer-link">Properties</Link></li>
              <li className="mb-2"><Link to="/contact" className="footer-link">Contact</Link></li>
            </ul>
          </Col>

          {/* --- Column 3: Legal --- */}
          <Col lg={2} md={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase text-light fw-bold mb-3">Legal</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/privacy" className="footer-link">Privacy Policy</Link></li>
              <li className="mb-2"><Link to="/terms" className="footer-link">Terms of Service</Link></li>
            </ul>
          </Col>

          {/* --- Column 4: Follow Us --- */}
          <Col lg={4} md={12} className="text-center text-lg-start">
            <h5 className="text-uppercase text-light fw-bold mb-3">Follow Us</h5>
            <p className="text-muted">Stay connected on our social channels.</p>
            <div>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon me-3">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon me-3">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon me-3">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </Col>
        </Row>
      </Container>
      
      {/* --- Bottom Bar --- */}
      <div className="footer-bottom-bar text-center p-3">
        <span>Copyright &copy; {new Date().getFullYear()} MERN Estate. Created by </span>
        <a className="fw-bold" href="https://www.linkedin.com/in/jainish-dabgar-87474a320/" target="_blank" rel="noopener noreferrer">
          Jainish Dabgar
        </a>
      </div>
    </footer>
  );
};

export default Footer;