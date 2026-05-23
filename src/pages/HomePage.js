import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Row, Col, Button, Carousel, Form, InputGroup } from 'react-bootstrap';
import { Container, Image } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import Spinner from '../components/Spinner';
import AboutUsPage from './info/AboutUsPage';
import HomeCarousel from '../components/HomeCarousel';
import NewListingsSection from '../components/NewListingsSection';

const HomePage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // 3. State for the homepage's search input
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('http://localhost:5000/api/properties/featured');
        setProperties(data); 
        setLoading(false);
      } catch (error) {
        console.error('Error fetching featured properties:', error);
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  // 4. Handler for the homepage search form
  const searchSubmitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      // Redirect to the properties page with the keyword as a query parameter
      navigate(`/properties?keyword=${keyword}`);
    } else {
      navigate('/properties'); // Or just go to the properties page if keyword is empty
    }
  };

  return (
    <>
      <Carousel pause="hover" className="bg-dark mb-5" interval={3000}>
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-image carousel-image"
            src="1.jpg"
            alt="First slide"
          />
          <Carousel.Caption className="carousel-caption">
            <p className="carousel-title">Find Your Dream Home Today</p>
            <p className="carousel-text">Luxury properties with breathtaking views.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-image"
            src="2.jpg"
            alt="Second slide"
          />
          <Carousel.Caption className="carousel-caption">
            <p className="carousel-title">Seamless Buying & Selling Experience</p>
            <p className="carousel-text">Our expert agents are here to guide you.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-image"
            src="3.jpg"
            alt="Third slide"
          />
          <Carousel.Caption className="carousel-caption">
            <p className="carousel-title">Explore Exclusive Listings</p>
            <p className="carousel-text">Browse a curated selection of premium properties.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>


      <div className="text-center my-5">
        <h1>Find Your Next Home</h1>
        <p className="lead">Search the largest inventory of homes for sale.</p>

        {/* 5. ADD THE SEARCH FORM */}
        <Row className="justify-content-center">
          <Col md={8}>
            <Form onSubmit={searchSubmitHandler}>
              <InputGroup className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Enter a City, Neighborhood, or Zip Code..."
                  size="lg"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
                <Button variant="primary" type="submit" id="button-addon2">
                  <i className="fas fa-search"></i> Search
                </Button>
              </InputGroup>
            </Form>
            <div className="text-center mt-4">
              <LinkContainer to="/properties">
                <Button variant="primary" size="lg">View All Properties</Button>
              </LinkContainer>
            </div>
          </Col>
        </Row>
      </div>
      
      <NewListingsSection />

      <h2 className="mb-4 text-center">Featured Properties</h2>
      
      {loading ? <Spinner /> : (
        <>
          <Row>
            {properties.length > 0 ? (
              properties.map((property) => (
                <Col key={property._id} sm={12} md={6} lg={4} xl={3}>
                  <PropertyCard property={property} />
                </Col>
              ))
            ) : (
              <Col className="text-center">
                <p>No featured properties at the moment. Check back soon!</p>
              </Col>
            )}
          </Row>
        </>
      )}
      
      <div className="text-center my-5">
        <h1>Find Your Perfect Property, Faster.</h1>
        <p className="lead text-muted">Browse our curated selection of premium listings, updated daily.</p>
      </div>
      <HomeCarousel />

      <AboutUsPage />
    </>
  );
};

export default HomePage;