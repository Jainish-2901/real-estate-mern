import React from 'react';
import { Container, Row, Col, Image, Card, Button } from 'react-bootstrap';
import CountUp from 'react-countup';
import TestimonialSlider from '../../components/TestimonialSlider'; 

// --- Reusable Component for Counter items ---
const CounterItem = ({ icon, end, suffix, label }) => (
  <div className="counter-box">
    <i className={`fas ${icon} fa-3x mb-3`}></i>
    <div className="counter-text">
      <CountUp 
        end={end} 
        duration={2.75}
        enableScrollSpy 
        scrollSpyDelay={300} 
      />
      {suffix}
    </div>
    <div className="label">{label}</div>
  </div>
);

// --- New Hero Section Component for a strong visual start ---
const HeroSection = () => (
  <div className="about-hero-section text-white text-center">
    <div className="hero-overlay"></div>
    <Container className="hero-content">
      <h1 className="display-3 text-light fw-bold">About MERN Estate</h1>
      <p className="lead text-white">Pioneering the future of real estate with technology and trust.</p>
    </Container>
  </div>
);

const AboutUsPage = () => {
  return (
    <>
      <HeroSection />

      {/* ================================= 
            SECTION 1: WHO WE ARE
      ================================== */}
      <Container className="my-5 py-5">
        <Row className="justify-content-center">
          <Col lg={8} className="text-center">
            <h2 className="section-heading">Who We Are</h2>
            <p className="lead text-muted">
              Founded in 2023, MERN Estate was built on the principle of leveraging cutting-edge
              technology to simplify the property buying and selling process.
            </p>
            <p>
              We are a team of dedicated professionals combining years of industry experience with a passion for innovation to deliver unparalleled service. We believe that finding your dream home should be an exciting and stress-free journey.
            </p>
          </Col>
        </Row>
      </Container>

      {/* ================================= 
            SECTION 2: VISION & MISSION (Alternating Layout)
      ================================== */}
      <section className="section-light-bg alternating-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <Image src="https://images.pexels.com/photos/209296/pexels-photo-209296.jpeg" rounded fluid className="shadow-lg" alt="Our Vision"/>
            </Col>
            <Col lg={6}>
              <i className="fas fa-eye fa-3x text-primary mb-3"></i>
              <h2>Our Vision</h2>
              <p className="lead">Creating innovative and unique projects that offer our customers a delightful and comfortable lifestyle.</p>
            </Col>
          </Row>
        </Container>
      </section>
      <section className="alternating-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="order-lg-2 mb-4 mb-lg-0">
              <Image src="https://images.pexels.com/photos/221016/pexels-photo-221016.jpeg" rounded fluid className="shadow-lg" alt="Our Mission"/>
            </Col>
            <Col lg={6} className="order-lg-1">
              <i className="fas fa-bullseye fa-3x text-primary mb-3"></i>
              <h2>Our Mission</h2>
              <p className="lead">To become a leading real estate company known for innovation, brand excellence, and unwavering commitment while achieving rapid growth.</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================================= 
            SECTION 3: COUNTER STATS
      ================================== */}
      <section className="my-5 py-5 bg-counter">
        <Container>
          <Row>
            <Col>
              <div className="counter-section">
                <CounterItem icon="fa-map-marker-alt" end={50} suffix="+" label="Landmarks" />
                <CounterItem icon="fa-users" end={100000} suffix="+" label="Happy Customers" />
                <CounterItem icon="fa-award" end={20} suffix="+" label="Years of Experience" />
                <CounterItem icon="fa-ruler-combined" end={30} suffix=" Million" label="Sq.Ft Developed" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================================= 
            SECTION 4: WHY CHOOSE US
      ================================== */}
      <section className="py-5 section-light-bg">
        <Container>
          <div className="text-center pb-4">
            <h2 className="section-heading">Why Choose Us</h2>
          </div>
          <div className="why-choose-us-section">
            <Card className="why-choose-us-card card-hover">
              <div className="icon mx-auto"><i className="fas fa-map-marker-alt"></i></div>
              <h3>Prime Location</h3>
              <p>We focus on accessibility, appearance, and amenities.</p>
            </Card>
            <Card className="why-choose-us-card card-hover">
              <div className="icon mx-auto"><i className="fas fa-award"></i></div>
              <h3>Quality & Value</h3>
              <p>Our properties feature floor plans and amenities that guarantee value.</p>
            </Card>
            <Card className="why-choose-us-card card-hover">
              <div className="icon mx-auto"><i className="fas fa-leaf"></i></div>
              <h3>Sustainable Builds</h3>
              <p>We prioritize sustainable features to positively impact the environment.</p>
            </Card>
            <Card className="why-choose-us-card card-hover">
              <div className="icon mx-auto"><i className="fas fa-shield-alt"></i></div>
              <h3>New Build Warranty</h3>
              <p>We protect buyers of new homes from structural defects and provide warranties.</p>
            </Card>
          </div>
        </Container>
      </section>
      
      {/* ================================= 
            SECTION 5: TESTIMONIALS
      ================================== */}
      <TestimonialSlider />

      {/* ================================= 
            SECTION 6: CALL TO ACTION
      ================================== */}
      <section className="py-5 bg-light cta-section">
        <Container>
          <Row>
            <Col className="text-center">
              <h1 className="callus-text">Ready to Begin?</h1>
              <h3 className="text-white mb-4">Let's Find Your Perfect Property</h3>
              <Button href="/contact" variant="primary" size="lg">Contact Us Today <i className="fas fa-arrow-right ms-2"></i></Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AboutUsPage;