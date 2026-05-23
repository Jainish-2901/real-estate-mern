import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Image, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import PropertyCard from './PropertyCard';
import Spinner from './Spinner';

const NewListingsSection = () => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNewListings = async () => {
            try {
                const { data } = await axios.get('/api/properties/new-listings');
                setListings(data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch new listings", error);
                setLoading(false);
            }
        };
        fetchNewListings();
    }, []);

    if (loading) return <Spinner />;
    if (!listings || listings.length === 0) return null;

    // The first item in the array is now our main featured property
    const mainListing = listings[0];
    // The rest of the items are for the cards below
    const otherListings = listings.slice(1, 4);

    return (
        <Container className="my-5">
            <h1 className="mb-4 text-center">Fresh on the Market</h1>
            
            {/* --- UPDATED MAIN FEATURE SECTION --- */}
            <Row className="align-items-center mb-5 p-4 bg-light rounded shadow-sm">
                <Col md={6} className="mb-4 mb-md-0">
                    <h5 className="text-danger">NEW LISTING</h5>
                    <h2>{mainListing.title}</h2>
                    <h5 className="text-muted">Starts From</h5>
                    <h3 className="text-primary fw-bold my-3">{`₹ ${mainListing.price}`}</h3>
                    
                    {/* Property Stats */}
                    <div className="d-flex justify-content-start my-3 text-muted">
                        <div className="me-4"><i className="fas fa-bed me-2"></i>{mainListing.bedrooms} Beds</div>
                        <div className="me-4"><i className="fas fa-bath me-2"></i>{mainListing.bathrooms} Baths</div>
                        <div><i className="fas fa-ruler-combined me-2"></i>{mainListing.area} sqft</div>
                    </div>

                    <p className="lead">{mainListing.description.substring(0, 150)}...</p>
                    
                    <LinkContainer to={`/property/${mainListing._id}`}>
                        <Button variant="primary">
                            View More Details <i className="fas fa-arrow-right ms-2"></i>
                        </Button>
                    </LinkContainer>
                </Col>
                <Col md={6}>
                    <LinkContainer to={`/property/${mainListing._id}`} style={{cursor: 'pointer'}}>
                        <Image 
                            src={mainListing.image}
                            rounded 
                            fluid 
                            alt={mainListing.title}
                        />
                    </LinkContainer>
                </Col>
            </Row>

            {/* Display other new listings as cards, if they exist */}
            {otherListings.length > 0 && (
                <Row>
                    <h3 className="mb-3">More New Listings</h3>
                    {otherListings.map(property => (
                        <Col key={property._id} sm={12} md={6} lg={4}>
                            <PropertyCard property={property} />
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
};

export default NewListingsSection;