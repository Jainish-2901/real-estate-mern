import React, { useState, useEffect } from 'react';
import { Row, Col, Image, Button } from 'react-bootstrap';

const API_URL = 'http://localhost:5000';

const PropertyImageGallery = ({ images, propertyTitle, onImageClick }) => {
    // State to track which image is currently shown as the main cover
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // This effect ensures that if the property's images change (e.g., on a new page load),
    // the gallery resets to the first image.
    useEffect(() => {
        setCurrentImageIndex(0);
    }, [images]);

    // If there are no images, show a default placeholder
    if (!images || images.length === 0) {
        return (
            <div className="main-image-container">
                <Image src={`${API_URL}/uploads/default-property.jpg`} alt="Default property" className="main-gallery-image" />
            </div>
        );
    }

    const mainImageSrc = images[currentImageIndex];

    // --- HANDLER FUNCTIONS for on-page navigation ---
    const goToNext = (e) => {
        e.stopPropagation(); // Prevents the lightbox from opening when clicking an arrow
        const newIndex = (currentImageIndex + 1) % images.length;
        setCurrentImageIndex(newIndex);
    };

    const goToPrevious = (e) => {
        e.stopPropagation(); // Prevents the lightbox from opening
        const newIndex = (currentImageIndex + images.length - 1) % images.length;
        setCurrentImageIndex(newIndex);
    };

    const handleThumbnailClick = (index) => {
        setCurrentImageIndex(index);
    };

    return (
        <div>
            {/* --- Main Image Viewer with On-Page Controls --- */}
            <div 
                className="main-image-container position-relative" 
                style={{cursor: 'pointer'}}
                // Clicking the container (but not the arrows) opens the lightbox
                onClick={() => onImageClick(currentImageIndex)}
            >
                <Image 
                    src={`${API_URL}${mainImageSrc}`} 
                    alt={propertyTitle} 
                    className="main-gallery-image"
                />

                {/* --- On-Page Next/Previous Buttons --- */}
                {images.length > 1 && (
                    <>
                        <Button variant="dark" className="gallery-arrow prev" onClick={goToPrevious}>
                            <i className="fas fa-chevron-left"></i>
                        </Button>
                        <Button variant="dark" className="gallery-arrow next" onClick={goToNext}>
                            <i className="fas fa-chevron-right"></i>
                        </Button>
                    </>
                )}
            </div>

            {/* --- Thumbnail Strip --- */}
            {images.length > 1 && (
                <Row xs={4} md={6} className="g-2 mt-2 thumbnail-strip">
                    {images.map((img, index) => (
                        <Col key={index}>
                            <Image 
                                src={`${API_URL}${img}`} 
                                alt={`${propertyTitle} thumbnail ${index + 1}`} 
                                fluid
                                rounded
                                className={`thumbnail-image ${currentImageIndex === index ? 'active' : ''}`}
                                onClick={() => handleThumbnailClick(index)}
                            />
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};

export default PropertyImageGallery;