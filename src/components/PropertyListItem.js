import React from 'react';
import { Card, Row, Col, Button, Badge } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const API_URL = 'http://localhost:5000';

const PropertyListItem = ({ property }) => {
    const companyName = "MERN Estate";
    const contactNumber = "+919773272749";

    // Since a property can have multiple units, find the lowest price to display
    const getStartingPrice = (units) => {
        if (!units || units.length === 0) return 'Price on Request';
        const minPrice = Math.min(...units.map(unit => unit.price));
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(minPrice);
    };

    const whatsappMessage = `Hello ${companyName}, I'm interested in this property: "${property.title}".`;
    const whatsappUrl = `https://wa.me/${contactNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    const telUrl = `tel:${contactNumber}`;

    // Get the first image as the primary one, or a default
    const primaryImage = property.images && property.images.length > 0 ? property.images[0] : '/uploads/default-property.jpg';

    return (
        <Card className="mb-4 shadow-sm card-hover property-list-item">
            <Row className="g-0">
                {/* --- Left Column: Image --- */}
                <Col md={4}>
                    <LinkContainer to={`/property/${property._id}`} style={{ cursor: 'pointer' }}>
                        <Card.Img src={`${API_URL}${primaryImage}`} className="property-list-image" />
                    </LinkContainer>
                </Col>

                {/* --- Right Column: Details --- */}
                <Col md={8}>
                    <Card.Body className="d-flex flex-column h-100">
                        <div>
                            <div className="d-flex justify-content-between">
                                <Card.Title className="mb-1 fw-bold">{property.title}</Card.Title>
                                <Badge bg="success" className="align-self-start">{property.status}</Badge>
                            </div>
                            <Card.Text className="text-muted mb-2">
                                <i className="fas fa-map-marker-alt me-2"></i>
                                {property.locationDetails?.city}, {property.locationDetails?.state}
                            </Card.Text>
                            <h4 className="fw-bold text-primary mb-3">{getStartingPrice(property.units)} <span className="h6 text-muted fw-normal">onwards</span></h4>
                            <p className="card-text description-snippet">
                                {property.description.substring(0, 120)}...
                            </p>
                        </div>
                        
                        {/* Amenities */}
                        <div className="my-2">
                            {(property.amenities || []).slice(0, 4).map(amenity => (
                                <Badge key={amenity} pill bg="light" text="dark" className="me-2 mb-2">
                                    {amenity}
                                </Badge>
                            ))}
                            {property.amenities.length > 4 && <Badge pill bg="light" text="dark">+{property.amenities.length - 4} more</Badge>}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-auto d-flex justify-content-between align-items-center pt-2 border-top">
                           <LinkContainer to={`/property/${property._id}`}>
                                <Button variant="dark" size="sm">View Details</Button>
                           </LinkContainer>
                           <div>
                                <a href={telUrl} className="btn btn-outline-secondary btn-sm me-2 rounded-circle" title="Call Us" style={{ width: '35px', height: '35px', lineHeight: '1.7' }}>
                                    <i className="fas fa-phone-alt"></i>
                                </a>
                                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-success btn-sm rounded-circle" title="Contact on WhatsApp" style={{ width: '35px', height: '35px', lineHeight: '1.7' }}>
                                    <i className="fab fa-whatsapp"></i>
                                </a>
                           </div>
                        </div>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    );
};

export default PropertyListItem;