import React, { useState, useEffect } from 'react';
import axios from 'axios';
// 1. Import useLocation to read the URL's query string
import { useLocation } from 'react-router-dom';
import { Row, Col, Form, Button, Card } from 'react-bootstrap';
import PropertyListItem from '../components/PropertyListItem'; 
import Spinner from '../components/Spinner';

const PropertiesPage = () => {
  const location = useLocation();

  // 2. This helper function reads the parameters from the URL when the page first loads
  const getInitialState = () => {
    const params = new URLSearchParams(location.search);
    return {
      keyword: params.get('keyword') || '',
      minPrice: params.get('minPrice') || '',
      maxPrice: params.get('maxPrice') || '',
    };
  };

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // 3. Initialize the state of the form fields using the values from the URL
  const [keyword, setKeyword] = useState(getInitialState().keyword);
  const [minPrice, setMinPrice] = useState(getInitialState().minPrice);
  const [maxPrice, setMaxPrice] = useState(getInitialState().maxPrice);
  
  // Also initialize the active search parameters with the values from the URL
  const [searchParams, setSearchParams] = useState(getInitialState());

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);

        const params = new URLSearchParams();
        if (searchParams.keyword) params.append('keyword', searchParams.keyword);
        if (searchParams.minPrice) params.append('minPrice', searchParams.minPrice);
        if (searchParams.maxPrice) params.append('maxPrice', searchParams.maxPrice);

        const { data } = await axios.get(`http://localhost:5000/api/properties?${params.toString()}`);
        setProperties(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching properties:', error);
        setLoading(false);
      }
    };
    fetchProperties();
  }, [searchParams]); // This effect runs whenever searchParams changes

  const submitHandler = (e) => {
    e.preventDefault();
    setSearchParams({ keyword, minPrice, maxPrice });
  };

  const resetHandler = () => {
    setKeyword('');
    setMinPrice('');
    setMaxPrice('');
    setSearchParams({}); 
  };

  return (
    <>
      <h1 className="mb-4">Search Properties</h1>

      <Card className="p-4 mb-5 shadow-sm">
        <Form onSubmit={submitHandler}>
          <Row className="align-items-end">
            <Col md={4}>
              <Form.Group controlId="keyword">
                <Form.Label>Keyword</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter location, title..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="minPrice">
                <Form.Label>Min Price (₹)</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="e.g., 5000000"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group controlId="maxPrice">
                <Form.Label>Max Price (₹)</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="e.g., 100000000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={2} className="d-flex">
              <Button type="submit" variant="primary" className="flex-grow-1 me-2">Search</Button>
              <Button onClick={resetHandler} variant="secondary" className="flex-grow-1">Reset</Button>
            </Col>
          </Row>
        </Form>
      </Card>
      
      {loading ? <Spinner /> : (
        <>
          {properties.length > 0 ? (
            properties.map((property) => (
              <PropertyListItem key={property._id} property={property} />
            ))
          ) : (
            <Col><h2>No properties found. Try adjusting your filters.</h2></Col>
          )}
        </>
      )}
    </>
  );
};

export default PropertiesPage;