import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const PropertyCard = ({ property }) => {
  // --- 1. DEFINE YOUR COMPANY DETAILS HERE ---
  const companyName = "MERN Estate";
  const contactNumber = "+919773272749"; // Use your actual business phone number with country code

  // --- 2. CONSTRUCT THE DYNAMIC URLS ---
  // Create the WhatsApp message text
  const whatsappMessage = `Hello ${companyName}, I'm interested in this property: "${property.title}".`;
  // Encode the message for use in a URL
  const encodedWhatsappMessage = encodeURIComponent(whatsappMessage);
  // Create the full WhatsApp link
  const whatsappUrl = `https://wa.me/${contactNumber}?text=${encodedWhatsappMessage}`;

  // Create the telephone link
  const telUrl = `tel:${contactNumber}`;

  return (
    // Note: The outer div from your example was redundant, so I've removed it. 
    // The Card component itself handles the layout.
    <Card className='my-3 p-3 rounded h-100 d-flex flex-column shadow-sm card-hover'>
      <LinkContainer to={`/property/${property._id}`} style={{ cursor: 'pointer' }}>
        <Card.Img 
          src={property.image} 
          variant='top' 
          style={{ height: '200px', objectFit: 'cover' }} 
        />
      </LinkContainer>

      <Card.Body className="d-flex flex-column">
        <LinkContainer to={`/property/${property._id}`} style={{ cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
          <Card.Title as='div'>
            <strong>{property.title}</strong>
          </Card.Title>
        </LinkContainer>
        
        <div className="d-flex align-items-baseline">
            <span className="text-muted me-2">Starts from</span>
            <Card.Text as='h4' className="fw-bold">{`₹ ${property.price}`}</Card.Text>
        </div>
        <Card.Text as='p' className="text-muted">{property.location}</Card.Text>

        {/* --- ICONS FOR BED/BATH/AREA --- */}
        <div className="d-flex justify-content-around my-2 text-center border-top border-bottom py-2">
            <div><i className="fas fa-bed me-1"></i>{property.bedrooms} <span className="d-none d-sm-inline">Beds</span></div>
            <div><i className="fas fa-bath me-1"></i>{property.bathrooms} <span className="d-none d-sm-inline">Baths</span></div>
            <div><i className="fas fa-ruler-combined me-1"></i>{property.area} <span className="d-none d-sm-inline">sqft</span></div>
        </div>

        {/* --- 3. UPDATED BUTTONS SECTION --- */}
        <div className="mt-auto d-flex justify-content-between align-items-center pt-3 gap-2">
          {/* Action buttons on the left */}
          <div>
            <LinkContainer to={`/property/${property._id}`}>
              <Button variant="outline-dark" size="sm" className="me-2 mb-2">View More</Button>
            </LinkContainer>
            <LinkContainer to={`/property/${property._id}/book`}>
              <Button variant="primary" size="sm">Book Now</Button>
            </LinkContainer>
          </div>
          {/* Social/Contact icons on the right */}
          <div>
            <a href={telUrl} className="btn btn-outline-secondary btn-sm me-2 mb-2" title="Call Us">
              <i className="fas fa-phone-alt"></i>
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-success btn-sm" title="Contact on WhatsApp">
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default PropertyCard;