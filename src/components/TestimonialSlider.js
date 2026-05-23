import React from 'react';
import Slider from 'react-slick';
import { Card } from 'react-bootstrap';

// Import the required CSS for react-slick
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const TestimonialSlider = () => {
  // Static data for our testimonials
  const testimonials = [
    {
      text: "MERN Estate made our home-buying journey incredibly smooth. Their transparent approach and dedication gave us complete peace of mind.",
      name: "Akash Gupta",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      text: "We were impressed by the high-quality construction and modern designs. Every detail reflects excellence, making it the perfect investment.",
      name: "Vikrantsinh Solanki",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      text: "The team was supportive and responsive throughout the process. They addressed all our concerns and ensured a hassle-free experience.",
      name: "Om Shinde",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      text: "Buying a home with MERN Estate was the best decision we made. From location to amenities, everything is top-notch. Truly a dream come true!",
      name: "Vikram Desai",
      rating: "⭐⭐⭐⭐⭐"
    }
  ];

  // Settings for the slider, including the responsive breakpoints
   const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    // Show only ONE slide at a time
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000, // Slightly longer speed for better readability
    // The responsive array is no longer needed since we always want to show 1 slide
  };

  return (
    <section className="testi-bg py-5">
      <div className="container">
        <div className="text-center pb-5">
          <h5 className="text-primary">Testimonial</h5>
          <h2 className="text-white">Hear from Our Satisfied Customers</h2>
        </div>
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="p-2">
              <Card className="testimonial-card">
                <Card.Body>
                  <div className="testimonial-icon">
                    <i className="fa fa-quote-left"></i>
                  </div>
                  <Card.Text className="description">
                    {testimonial.text}
                  </Card.Text>
                  <div className="rating-and-author">
                    <span>{testimonial.rating}</span>
                    <h5 className="title mt-3">{testimonial.name}</h5>
                  </div>
                </Card.Body>
              </Card>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TestimonialSlider;