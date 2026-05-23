import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Carousel } from 'react-bootstrap';
import Spinner from './Spinner';

const BACKAPI_URL = 'http://localhost:5000';

const HomeCarousel = () => {
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSlides = async () => {
            try {
                // The backend /api/carousel route should be sorted by 'sortOrder'
                // and should filter for active, image-only slides.
                const { data } = await axios.get('/api/carousel');
                setSlides(data);
            } catch (error) {
                console.error('Failed to fetch carousel slides:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchSlides();
    }, []);

    // Show a spinner while loading
    if (loading) {
        // You can add a placeholder div with a fixed height to prevent layout shift
        return (
            <div className="ratio ratio-16x9 mb-5 bg-dark">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Spinner />
                </div>
            </div>
        );
    }
    
    // Don't render the component at all if there are no slides from the backend
    if (slides.length === 0) {
        return null; 
    }

    return (
        <Carousel 
            pause="hover" 
            className="bg-dark mb-5" 
            interval={3000}      // Auto-slides every 3 seconds
            wrap={true}           // This ensures it loops continuously (this is the default, but we can be explicit)
            controls={true}       // Set to true to show arrows, false to hide them
            indicators={true}     // Keeps the dots at the bottom
        >
            {slides.map((slide) => (
                <Carousel.Item key={slide._id}>
                    <img
                        className="d-block w-100 carousel-image"
                        src={`${BACKAPI_URL}${slide.mediaUrl}`}
                        alt="Homepage banner slide"
                    />
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default HomeCarousel;