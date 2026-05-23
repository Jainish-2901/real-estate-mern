import React, { useState, useEffect, useContext, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Image,
  ListGroup,
  Card,
  Button,
  Badge,
  Form,
  Alert,
} from "react-bootstrap";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import YouTube from "react-youtube";

import Spinner from "../components/Spinner";
import PropertyImageGallery from "../components/property/PropertyImageGallery";
import AgentContactCard from "../components/property/AgentContactCard";
import { AuthContext } from "../context/AuthContext";
import PropertyCard from "../components/PropertyCard";

const API_URL = "http://localhost:5000";

// Helper function for price range display
const getPriceRange = (units = []) => {
  if (units.length === 0) return "Price on Request";
  const prices = units.map((unit) => unit.price);
  const minPrice = Math.min(...prices);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(minPrice);
};

// Helper function to extract YouTube ID
const getYouTubeId = (url) => {
  if (!url || typeof url !== "string") return null;
  let videoId;
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname === "youtu.be") {
      videoId = urlObj.pathname.slice(1);
    } else if (urlObj.hostname.includes("youtube.com")) {
      videoId = urlObj.searchParams.get("v");
    }
  } catch (e) {
    return null;
  }
  if (videoId) {
    const ampersandPosition = videoId.indexOf("&");
    return ampersandPosition !== -1
      ? videoId.substring(0, ampersandPosition)
      : videoId;
  }
  return null;
};

// --- RATING & STAR INPUT COMPONENTS ---
const Rating = ({ value, text }) => (
  <div className="rating my-1">
    {[...Array(5)].map((_, index) => {
      const ratingValue = index + 1;
      return (
        <span key={index}>
          <i
            style={{ color: "#f8c107" }}
            className={
              value >= ratingValue
                ? "fas fa-star"
                : value >= ratingValue - 0.5
                ? "fas fa-star-half-alt"
                : "far fa-star"
            }
          ></i>
        </span>
      );
    })}
    {text && <span className="ms-2 text-muted">{text}</span>}
  </div>
);

const StarRatingInput = ({ rating, onRating }) => {
  const [hover, setHover] = useState(0);
  return (
    <div className="star-rating-input">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <label key={index} style={{ cursor: "pointer" }}>
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              onClick={() => onRating(ratingValue)}
              style={{ display: "none" }}
            />
            <i
              className="fas fa-star"
              style={{
                color: ratingValue <= (hover || rating) ? "#ffc107" : "#e4e5e9",
                fontSize: "1.75rem",
                transition: "color 200ms",
              }}
              onMouseEnter={() => setHover(ratingValue)}
              onMouseLeave={() => setHover(0)}
            ></i>
          </label>
        );
      })}
    </div>
  );
};

const PropertyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useContext(AuthContext);

  const [property, setProperty] = useState(null);
  const [relatedProperties, setRelatedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // State for Main Gallery Lightbox
  const [mainLightboxOpen, setMainLightboxOpen] = useState(false);
  const [mainLightboxIndex, setMainLightboxIndex] = useState(0);

  // State for Project Gallery Lightbox
  const [projectLightboxOpen, setProjectLightboxOpen] = useState(false);
  const [projectLightboxIndex, setProjectLightboxIndex] = useState(0);

  // Review Form State
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  });

  const fetchPropertyData = useCallback(async () => {
    try {
      setLoading(true);
      const { data: propertyData } = await axios.get(`/api/properties/${id}`);
      setProperty(propertyData);

      const { data: relatedData } = await axios.get(
        `/api/properties/related/${id}`
      );
      setRelatedProperties(relatedData);

      setLoading(false);
    } catch (err) {
      setError("Property not found or an error occurred.");
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchPropertyData();
  }, [fetchPropertyData]);

  const reviewSubmitHandler = async (e) => {
    e.preventDefault();
    if (!userInfo) {
      navigate("/login");
      return;
    }
    setReviewError("");
    setReviewSuccess("");
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      await axios.post(
        `/api/properties/${id}/reviews`,
        { rating, comment },
        config
      );
      setReviewSuccess("Review submitted! Thank you.");
      setRating(0);
      setComment("");
    } catch (err) {
      setReviewError(err.response?.data?.message || "Failed to submit review.");
    }
  };

  if (loading) return <Spinner />;
  if (error)
    return (
      <Container className="text-center my-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  if (!property)
    return <h2 className="text-center my-5">Property Not Found</h2>;

  // Prepare slide data for both lightboxes
  const mainGallerySlides = (property.images || []).map((img) => ({
    src: `${API_URL}${img}`,
  }));
  const projectGallerySlides = (property.projectGalleryImages || []).map(
    (img) => ({ src: `${API_URL}${img}` })
  );

  return (
    <>
      <Container className="my-4">
        <Row>
          <Col lg={8}>
            {/* --- HEADER --- */}
            <section className="mb-4">
              <div className="d-flex justify-content-between align-items-start flex-wrap">
                <div>
                  <Badge bg="info" className="mb-2">
                    {property.status}
                  </Badge>
                  <h1 className="fw-bold mb-1">{property.title}</h1>
                  <p className="text-muted">
                    <i className="fas fa-map-marker-alt me-2"></i>
                    {`${property.locationDetails?.city}, ${property.locationDetails?.state}`}
                  </p>
                </div>
                <Button
                  variant="outline-secondary"
                  onClick={() => alert("Favorite feature coming soon!")}
                >
                  <i className="far fa-heart me-2"></i>Save Property
                </Button>
              </div>
              <hr />
            </section>

            {/* --- MAIN PROPERTY IMAGE GALLERY --- */}
            <section id="gallery" className="mb-5">
              <PropertyImageGallery
                images={property.images}
                propertyTitle={property.title}
                onImageClick={(index) => {
                  setMainLightboxIndex(index);
                  setMainLightboxOpen(true);
                }}
              />
            </section>

            <Lightbox
              open={mainLightboxOpen}
              close={() => setMainLightboxOpen(false)}
              slides={mainGallerySlides}
              index={mainLightboxIndex}
              on={{ view: ({ index }) => setMainLightboxIndex(index) }}
            />

            {/* --- ABOUT PROJECT --- */}
            <section id="about" className="mb-5">
              <h3 className="section-title-underline">
                About {property.projectName || property.title}
              </h3>
              <p style={{ whiteSpace: "pre-wrap" }}>{property.description}</p>
            </section>

            {/* --- UNIT DETAILS --- */}
            <section id="units" className="mb-5">
              <h3 className="section-title-underline">
                Available Units & Pricing
              </h3>
              <Row xs={1} md={2} className="g-4 mt-2">
                {(property.units || []).map((unit) => (
                  <Col key={unit._id}>
                    <Card className="h-100 card-hover">
                      <Card.Body>
                        <Card.Title className="d-flex justify-content-between align-items-center">
                          <span className="fw-bold fs-5">{unit.unitType}</span>
                          {unit.isAvailable ? (
                            <Badge
                              bg="success-soft"
                              text="success"
                              className="p-2"
                            >
                              Available
                            </Badge>
                          ) : (
                            <Badge bg="secondary">Sold</Badge>
                          )}
                        </Card.Title>
                        <Card.Subtitle className="mb-2 text-muted">
                          {unit.area} sqft
                        </Card.Subtitle>
                        <h4 className="fw-bold text-primary my-3">
                          {formatter.format(unit.price)}
                        </h4>
                        <div className="d-flex justify-content-start text-muted">
                          <span className="me-4">
                            <i className="fas fa-bed me-2"></i>
                            {unit.bedrooms} Beds
                          </span>
                          <span>
                            <i className="fas fa-bath me-2"></i>
                            {unit.bathrooms} Baths
                          </span>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </section>

            {/* --- AMENITIES --- */}
            <section id="amenities" className="mb-5">
              <h3 className="section-title-underline">Amenities</h3>
              <Row xs={2} md={3} lg={4} className="g-3 mt-2">
                {(property.amenities || []).map((amenity) => (
                  <Col key={amenity}>
                    <i className="fas fa-check text-success me-2"></i>
                    {amenity}
                  </Col>
                ))}
              </Row>
            </section>

            {/* --- PROJECT GALLERY & VIDEO --- */}
            <section id="project-media" className="mb-5">
              <h3 className="section-title-underline">
                Project Gallery & Video
              </h3>
              {(property.youtubeUrl || property.videoUrl) && (
                <div className="mb-4">
                  {/* Prioritize YouTube URL if it exists */}
                  {property.youtubeUrl ? (
                    <div className="video-responsive shadow-sm rounded">
                      <YouTube
                        videoId={getYouTubeId(property.youtubeUrl)}
                        opts={{ width: "100%", height: "100%" }}
                      />
                    </div>
                  ) : (
                    <video
                      src={`${API_URL}${property.videoUrl}`}
                      controls
                      className="w-100 rounded shadow-sm"
                    />
                  )}
                </div>
              )}
              <Row xs={2} md={3} className="g-3 mt-3">
                {(property.projectGalleryImages || []).map((img, index) => (
                  <Col key={index}>
                    <Image
                      src={`${API_URL}${img}`}
                      alt={`Project gallery image ${index + 1}`}
                      fluid
                      rounded
                      className="shadow-sm"
                      style={{
                        cursor: "pointer",
                        height: "180px",
                        width: "100%",
                        objectFit: "cover",
                      }}
                      onClick={() => {
                        setProjectLightboxIndex(index);
                        setProjectLightboxOpen(true);
                      }}
                    />
                  </Col>
                ))}
              </Row>
            </section>

            <Lightbox
              open={projectLightboxOpen}
              close={() => setProjectLightboxOpen(false)}
              slides={projectGallerySlides}
              index={projectLightboxIndex}
              on={{ view: ({ index }) => setProjectLightboxIndex(index) }}
            />

            {/* --- LOCATION MAP --- */}
            <section id="location" className="mb-5">
              <h3 className="section-title-underline">Location</h3>
              {property.locationDetails?.googleMapSrc ? (
                <div
                  className="map-preview-container shadow-sm"
                  dangerouslySetInnerHTML={{
                    __html: `<iframe src="${property.locationDetails.googleMapSrc}" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
                  }}
                />
              ) : (
                <Alert variant="secondary">Map data not available.</Alert>
              )}
            </section>

            {/* --- REVIEWS --- */}
            <section id="reviews" className="mb-5">
              <h3 className="section-title-underline">Ratings & Reviews</h3>
              <div className="mb-3">
                <Rating
                  value={property.rating}
                  text={`${property.numReviews} reviews`}
                />
              </div>
              <ListGroup variant="flush">
                {property.reviews.map((review) => (
                  <ListGroup.Item key={review._id} className="px-0">
                    <div className="d-flex w-100 justify-content-between">
                      <strong>{review.name}</strong>
                      <small className="text-muted">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </small>
                    </div>
                    <Rating value={review.rating} />
                    <p className="mb-1 mt-2">{review.comment}</p>
                  </ListGroup.Item>
                ))}
              </ListGroup>
              <div className="my-4 pt-4 border-top">
                <h4 className="mb-3">Write a Review</h4>
                {reviewSuccess && (
                  <Alert variant="success">{reviewSuccess}</Alert>
                )}
                {reviewError && <Alert variant="danger">{reviewError}</Alert>}
                {userInfo ? (
                  <Form onSubmit={reviewSubmitHandler}>
                    <Form.Group controlId="rating" className="mb-3">
                      <Form.Label>Your Rating</Form.Label>
                      <StarRatingInput
                        rating={rating}
                        onRating={(rate) => setRating(rate)}
                      />
                    </Form.Group>
                    <Form.Group controlId="comment" className="mb-3">
                      <Form.Label>Your Comment</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows="3"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                      ></Form.Control>
                    </Form.Group>
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={rating === 0 || !comment}
                    >
                      Submit Review
                    </Button>
                  </Form>
                ) : (
                  <Alert variant="info">
                    Please <Link to="/login">sign in</Link> to write a review.
                  </Alert>
                )}
              </div>
            </section>
          </Col>

          {/* =============================
                            RIGHT STICKY SIDEBAR (lg-4)
                    ============================== */}
          <Col lg={4}>
            <div className="sticky-top" style={{ top: "80px" }}>
              <Card className="shadow-sm mb-4">
                <Card.Header as="h5">Quick Actions</Card.Header>
                <Card.Body>
                  <p className="text-muted mb-1">Starting From</p>
                  <h2 className="fw-bold text-primary mb-3">
                    {getPriceRange(property.units)}
                  </h2>
                  <div className="d-grid gap-2">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => navigate(`/property/${property._id}/book`)}
                    >
                      Book Site Visit
                    </Button>
                    {property.brochureUrl && (
                      <Button
                        variant="outline-danger"
                        href={`${API_URL}${property.brochureUrl}`}
                        target="_blank"
                      >
                        <i className="fas fa-file-pdf me-2"></i>Download
                        Brochure
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
              <AgentContactCard
                agent={property.agent}
                propertyTitle={property.title}
              />
            </div>
          </Col>
        </Row>

        {/* --- RELATED PROPERTIES --- */}
        {relatedProperties.length > 0 && (
          <section id="related" className="mt-5 pt-5 border-top">
            <h3 className="section-title-underline mb-4">
              You Might Also Like
            </h3>
            <Row>
              {relatedProperties.map((prop) => (
                <Col key={prop._id} md={6} lg={3} className="mb-3">
                  <PropertyCard property={prop} />
                </Col>
              ))}
            </Row>
          </section>
        )}
      </Container>
    </>
  );
};

export default PropertyDetailPage;
