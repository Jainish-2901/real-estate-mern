import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Card,
  Table,
  Modal,
  Image,
  ProgressBar,
  InputGroup,
  Badge,
} from "react-bootstrap";
import { useNavigate, useParams, Link } from "react-router-dom";
import Spinner from "../../components/Spinner";

// --- Reusable Constants ---
const initialUnitState = {
  unitType: "",
  price: "",
  area: "",
  bedrooms: "",
  bathrooms: "",
  isAvailable: true,
};
const COMMON_AMENITIES = [
  "Swimming Pool",
  "Gymnasium",
  "24/7 Security",
  "Clubhouse",
  "Reserved Parking",
  "Power Backup",
  "Children's Play Area",
  "Landscaped Garden",
  "Elevator",
  "Intercom Facility",
  "CCTV Surveillance",
  "Visitor Parking",
];
const API_URL = "http://localhost:5000";

const PropertyEditPage = () => {
  const { id: propertyId } = useParams();
  const navigate = useNavigate();
  const isEditing = !!propertyId;

  // --- State Management ---
  const [propertyData, setPropertyData] = useState({
    title: "",
    description: "",
    status: "For Sale",
    images: [],
    projectGalleryImages: [],
    videoUrl: "",
    youtubeUrl: "",
    videoType: "youtube",
    brochureUrl: "",
    yearBuilt: "",
    possessionDate: "",
    amenities: [],
    locationDetails: {
      address: "",
      city: "",
      state: "",
      zipCode: "",
      googleMapSrc: "",
    },
    projectName: "",
    units: [],
    agent: "",
  });
  const [agents, setAgents] = useState([]);
  const [customAmenity, setCustomAmenity] = useState("");
  const [showUnitModal, setShowUnitModal] = useState(false);
  const [currentUnit, setCurrentUnit] = useState(initialUnitState);
  const [editingUnitIndex, setEditingUnitIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [uploading, setUploading] = useState({
    images: false,
    projectGalleryImages: false,
    brochureUrl: false,
    videoUrl: false,
  });
  const [uploadProgress, setUploadProgress] = useState(0);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const fetchData = useCallback(async () => {
    if (!userInfo?.token) {
      navigate("/admin/login");
      return;
    }
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data: usersData } = await axios.get("/api/users", config);
      setAgents(usersData);
      if (isEditing) {
        const { data: property } = await axios.get(
          `/api/properties/${propertyId}`,
          config
        );
        setPropertyData(property);
      }
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch required data.");
      setLoading(false);
    }
  }, [propertyId, isEditing, userInfo?.token, navigate]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // --- HANDLER FUNCTIONS ---
  const handlePropertyChange = (e) => {
    const { id, value } = e.target;
    if (id.includes(".")) {
      const [parent, child] = id.split(".");
      setPropertyData((prev) => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value },
      }));
    } else {
      setPropertyData((prev) => ({ ...prev, [id]: value }));
    }
  };
  const handleUnitChange = (e) => {
    const { id, value, type, checked } = e.target;
    setCurrentUnit((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));
  };
  const handleShowUnitModal = (unit = null, index = null) => {
    setCurrentUnit(unit ? unit : initialUnitState);
    setEditingUnitIndex(index);
    setShowUnitModal(true);
  };
  const handleCloseUnitModal = () => {
    setShowUnitModal(false);
    setCurrentUnit(initialUnitState);
    setEditingUnitIndex(null);
  };
  const handleSaveUnit = () => {
    const newUnits = [...(propertyData.units || [])];
    if (editingUnitIndex !== null) {
      newUnits[editingUnitIndex] = currentUnit;
    } else {
      newUnits.push(currentUnit);
    }
    setPropertyData({ ...propertyData, units: newUnits });
    handleCloseUnitModal();
  };
  const handleRemoveUnit = (indexToRemove) => {
    if (window.confirm("Are you sure you want to remove this unit?")) {
      setPropertyData({
        ...propertyData,
        units: propertyData.units.filter((_, index) => index !== indexToRemove),
      });
    }
  };
  const handleAmenityToggle = (amenity) => {
    const amenities = propertyData.amenities || [];
    setPropertyData({
      ...propertyData,
      amenities: amenities.includes(amenity)
        ? amenities.filter((a) => a !== amenity)
        : [...amenities, amenity],
    });
  };
  const handleAddCustomAmenity = () => {
    if (
      customAmenity &&
      !(propertyData.amenities || []).includes(customAmenity)
    ) {
      setPropertyData({
        ...propertyData,
        amenities: [...(propertyData.amenities || []), customAmenity],
      });
      setCustomAmenity("");
    }
  };
  const fileUploadHandler = async (
    e,
    fileType,
    stateFieldName,
    isMultiple = false
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const formData = new FormData();
    const uploadEndpoint = fileType; // 'image', 'video', 'brochure'

    // This is the name of the field that multer on the backend expects.
    // For our multi-image route, it's always 'images'.
    const multerFieldName = isMultiple ? "images" : fileType;

    if (isMultiple) {
      for (let i = 0; i < files.length; i++) {
        formData.append(multerFieldName, files[i]);
      }
    } else {
      formData.append(multerFieldName, files[0]);
    }

    setUploading((prev) => ({ ...prev, [stateFieldName]: true }));
    setUploadProgress(0);

    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${userInfo.token}`,
        },
        onUploadProgress: (p) =>
          setUploadProgress(Math.round((p.loaded * 100) / p.total)),
      };
      // The endpoint is correct ('/image' for both multi-uploads)
      const { data } = await axios.post(
        `/api/upload/${uploadEndpoint}`,
        formData,
        config
      );

      if (isMultiple) {
        // Use the 'stateFieldName' to update the correct state array
        setPropertyData((prev) => ({
          ...prev,
          [stateFieldName]: [...(prev[stateFieldName] || []), ...data.paths],
        }));
      } else {
        setPropertyData((prev) => ({ ...prev, [stateFieldName]: data.path }));
      }
    } catch (err) {
      setError(
        `Upload for ${stateFieldName} failed: ${
          err.response?.data?.message || ""
        }`
      );
    } finally {
      setUploading((prev) => ({ ...prev, [stateFieldName]: false }));
    }
  };

  // --- SEPARATE REMOVE HANDLERS ---
  const handleRemoveMainImage = (imgToRemove) => {
    setPropertyData((prev) => ({
      ...prev,
      images: prev.images.filter((img) => img !== imgToRemove),
    }));
  };

  const handleRemoveProjectImage = (imgToRemove) => {
    setPropertyData((prev) => ({
      ...prev,
      projectGalleryImages: prev.projectGalleryImages.filter(
        (img) => img !== imgToRemove
      ),
    }));
  };

  const handleRemoveBrochure = () => {
    setPropertyData((prev) => ({ ...prev, brochureUrl: "" }));
  };

  const handleRemoveVideo = () => {
    setPropertyData((prev) => ({ ...prev, videoUrl: "" }));
  };

  const handleSaveProperty = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      if (isEditing) {
        await axios.put(`/api/properties/${propertyId}`, propertyData, config);
        setSuccess("Property updated successfully!");
      } else {
        const { data } = await axios.post(
          "/api/properties",
          propertyData,
          config
        );
        setSuccess("Property created successfully! Redirecting...");
        setTimeout(() => navigate(`/admin/property/${data._id}/edit`), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save property.");
    }
  };

  if (loading) return <Spinner />;

  return (
    <Container fluid>
      <Link to="/admin/manage-properties" className="btn btn-light my-3">
        <i className="fas fa-arrow-left me-2"></i>Go Back
      </Link>
      <h1>
        {isEditing ? "Edit Property / Project" : "Add New Property / Project"}
      </h1>
      {error && (
        <Alert variant="danger" onClose={() => setError("")} dismissible>
          {error}
        </Alert>
      )}
      {success && (
        <Alert variant="success" onClose={() => setSuccess("")} dismissible>
          {success}
        </Alert>
      )}

      <Form onSubmit={handleSaveProperty} className="mt-3">
        <Row>
          <Col xl={8}>
          {/* --- LEFT MAIN CONTENT COLUMN --- */}
            {/* Main Details Card */}
            <Card className="mb-4">
              <Card.Header>
                <h4>Main Details</h4>
              </Card.Header>
              <Card.Body>
                <Form.Group className="mb-3" controlId="title">
                  <Form.Label>Project Title</Form.Label>
                  <Form.Control
                    type="text"
                    value={propertyData.title || ""}
                    onChange={handlePropertyChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="description">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    value={propertyData.description || ""}
                    onChange={handlePropertyChange}
                    required
                  />
                </Form.Group>
              </Card.Body>
            </Card>
            {/* Units Card */}
            {/* --- UPDATED Units Card --- */}
            <Card className="mb-4">
              <Card.Header>
                <Row>
                  <Col>
                    <h4>Available Units</h4>
                  </Col>
                  <Col className="text-end">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => handleShowUnitModal()}
                    >
                      <i className="fas fa-plus me-2"></i>Add Unit
                    </Button>
                  </Col>
                </Row>
              </Card.Header>
              <Card.Body>
                {/* 1. Add the "table-to-card" className to the Table */}
                <Table
                  striped
                  bordered
                  hover
                  size="sm"
                  responsive
                  className="table-to-card"
                >
                  <thead>
                    <tr>
                      <th>Unit Type</th>
                      <th>Price (₹)</th>
                      <th>Area (sqft)</th>
                      <th>Beds</th>
                      <th>Baths</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(propertyData.units || []).map((unit, index) => (
                      <tr key={index}>
                        {/* 2. Add data-label attributes to each <td> */}
                        <td data-label="Unit Type">{unit.unitType}</td>
                        <td data-label="Price">{unit.price}</td>
                        <td data-label="Area (sqft)">{unit.area}</td>
                        <td data-label="Beds">{unit.bedrooms}</td>
                        <td data-label="Baths">{unit.bathrooms}</td>
                        <td data-label="Actions">
                          <Button
                            variant="light"
                            size="sm"
                            className="me-2"
                            onClick={() => handleShowUnitModal(unit, index)}
                            title="Edit Unit"
                          >
                            <i className="fas fa-edit"></i>
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleRemoveUnit(index)}
                            title="Remove Unit"
                          >
                            <i className="fas fa-trash"></i>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
                {(!propertyData.units || propertyData.units.length === 0) && (
                  <p className="text-center text-muted">
                    No units added yet. Click "Add Unit" to get started.
                  </p>
                )}
              </Card.Body>
            </Card>
            {/* Amenities Card */}
            <Card className="mb-4">
              <Card.Header>
                <h4>Amenities</h4>
              </Card.Header>
              <Card.Body>
                <div className="amenities-grid">
                  {COMMON_AMENITIES.map((amenity) => (
                    <Form.Check
                      key={amenity}
                      type="checkbox"
                      id={`amenity-${amenity}`}
                      label={amenity}
                      checked={(propertyData.amenities || []).includes(amenity)}
                      onChange={() => handleAmenityToggle(amenity)}
                    />
                  ))}
                </div>
                <hr />
                <h5>Custom Amenities</h5>
                <div>
                  {(propertyData.amenities || [])
                    .filter((a) => !COMMON_AMENITIES.includes(a))
                    .map((amenity) => (
                      <Badge
                        key={amenity}
                        pill
                        bg="secondary"
                        className="me-2 p-2 fs-6"
                      >
                        {amenity}{" "}
                        <i
                          className="fas fa-times-circle ms-1"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleAmenityToggle(amenity)}
                        ></i>
                      </Badge>
                    ))}
                </div>
                <InputGroup className="mt-3">
                  <Form.Control
                    placeholder="Add a custom amenity..."
                    value={customAmenity}
                    onChange={(e) => setCustomAmenity(e.target.value)}
                  />
                  <Button
                    variant="outline-secondary"
                    onClick={handleAddCustomAmenity}
                  >
                    Add
                  </Button>
                </InputGroup>
              </Card.Body>
            </Card>
            {/* Project Details Card */}
            <Card className="mb-4">
              <Card.Header>
                <h4>About Project</h4>
              </Card.Header>
              <Card.Body>
                <Form.Group className="mb-3" controlId="projectName">
                  <Form.Label>Project Name (if applicable)</Form.Label>
                  <Form.Control
                    type="text"
                    value={propertyData.projectName || ""}
                    onChange={handlePropertyChange}
                  />
                </Form.Group>
              </Card.Body>
            </Card>
          </Col>
          <Col xl={4}>
            {/* Status & Details Card */}
            <Card className="mb-4">
              <Card.Header>
                <h4>Status & Details</h4>
              </Card.Header>
              <Card.Body>
                <Form.Group className="mb-3" controlId="status">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    value={propertyData.status || "For Sale"}
                    onChange={handlePropertyChange}
                  >
                    <option value="For Sale">For Sale</option>
                    <option value="For Rent">For Rent</option>
                    <option value="Sold">Sold</option>
                    <option value="Rented">Rented</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3" controlId="agent">
                  <Form.Label>Assigned Agent</Form.Label>
                  <InputGroup>
                    <Form.Select
                      value={propertyData.agent || ""}
                      onChange={handlePropertyChange}
                    >
                      <option value="">- Select Agent -</option>
                      {agents.map((agent) => (
                        <option key={agent._id} value={agent._id}>
                          {agent.name}
                        </option>
                      ))}
                    </Form.Select>
                    <Button
                      variant="outline-secondary"
                      onClick={() =>
                        alert("Manage Agents feature coming soon.")
                      }
                      title="Manage Agents"
                    >
                      <i className="fas fa-users-cog"></i>
                    </Button>
                  </InputGroup>
                </Form.Group>
                <Form.Group className="mb-3" controlId="yearBuilt">
                  <Form.Label>Year Built</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="e.g., 2023"
                    value={propertyData.yearBuilt || ""}
                    onChange={handlePropertyChange}
                  />
                </Form.Group>
              </Card.Body>
            </Card>
            {/* Media Card */}
            <Card className="mb-4">
              <Card.Header>
                <h4>Media</h4>
              </Card.Header>
              <Card.Body>
                <Form.Group controlId="imageFiles" className="mb-3">
                  <Form.Label>Main Property Images</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) =>
                      fileUploadHandler(e, "image", "images", true)
                    }
                  />
                  <p className="form-text text-muted">
                    First image is the main cover.
                  </p>
                  {uploading.images && (
                    <ProgressBar
                      animated
                      now={uploadProgress}
                      className="mt-2"
                      label={`${uploadProgress}%`}
                    />
                  )}
                </Form.Group>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {(propertyData.images || []).map((img, index) => (
                    <div key={index} className="position-relative">
                      <Image
                        src={`${API_URL}${img}`}
                        thumbnail
                        style={{
                          width: "75px",
                          height: "75px",
                          objectFit: "cover",
                        }}
                      />
                      <Button
                        variant="danger"
                        size="sm"
                        className="position-absolute top-0 end-0"
                        style={{
                          transform: "translate(25%, -25%)",
                          borderRadius: "50%",
                          lineHeight: "1",
                          padding: ".2rem .4rem",
                        }}
                        onClick={() => handleRemoveMainImage(img, "images")}
                      >
                        <i className="fas fa-times fa-xs"></i>
                      </Button>
                    </div>
                  ))}
                </div>
                <hr />
                {/* --- Project Gallery Images Uploader --- */}
                <Form.Group controlId="projectGalleryFiles" className="mb-3">
                  <Form.Label>Project Gallery Images</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) =>
                      fileUploadHandler(
                        e,
                        "image",
                        "projectGalleryImages",
                        true
                      )
                    }
                  />
                  {uploading.projectGalleryImages && (
                    <ProgressBar
                      animated
                      now={uploadProgress}
                      className="mt-2"
                      label={`${uploadProgress}%`}
                    />
                  )}
                </Form.Group>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {(propertyData.projectGalleryImages || []).map(
                    (img, index) => (
                      <div key={index} className="position-relative">
                        <Image
                          src={`${API_URL}${img}`}
                          thumbnail
                          style={{
                            width: "75px",
                            height: "75px",
                            objectFit: "cover",
                          }}
                        />
                        <Button
                          variant="danger"
                          size="sm"
                          className="position-absolute top-0 end-0"
                          style={{ transform: "translate(25%, -25%)" }}
                          onClick={() =>
                            handleRemoveProjectImage(
                              img,
                              "projectGalleryImages"
                            )
                          }
                        >
                          <i className="fas fa-times fa-xs"></i>
                        </Button>
                      </div>
                    )
                  )}
                </div>
                <hr />
                <Form.Group controlId="brochureFile" className="mb-3">
                  <Form.Label>Brochure (PDF)</Form.Label>
                  {/* This calls the handler with fileType='brochure' and fieldName='brochureUrl' */}
                  <Form.Control
                    type="file"
                    accept=".pdf"
                    onChange={(e) =>
                      fileUploadHandler(e, "brochure", "brochureUrl")
                    }
                  />
                  {propertyData.brochureUrl && (
                    <div className="d-flex justify-content-between align-items-center">
                      <a
                        href={`${API_URL}${propertyData.brochureUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="fas fa-file-pdf me-2"></i>View Current
                        Brochure
                      </a>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={handleRemoveBrochure}
                      >
                        Remove
                      </Button>
                    </div>
                  )}
                </Form.Group>
                <hr />
                <Form.Group className="mb-3" controlId="youtubeUrl">
                  <Form.Label>YouTube Video URL</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Paste YouTube link here"
                    value={propertyData.youtubeUrl || ""}
                    onChange={handlePropertyChange}
                  />
                </Form.Group>

                <Form.Group controlId="videoFile" className="mb-3">
                  <Form.Label>Or, Upload a Video File</Form.Label>
                  {propertyData.videoUrl ? (
                    <div className="mt-2">
                      <video
                        src={`${API_URL}${propertyData.videoUrl}`}
                        width="100%"
                        controls
                        className="mb-2"
                      />
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={handleRemoveVideo}
                      >
                        Remove Video
                      </Button>
                    </div>
                  ) : (
                    // Otherwise, show the file uploader
                    <>
                      <Form.Control
                        type="file"
                        accept="video/*"
                        onChange={(e) =>
                          fileUploadHandler(e, "video", "videoUrl")
                        }
                      />
                      {uploading.videoUrl && (
                        <ProgressBar
                          animated
                          now={uploadProgress}
                          className="mt-2"
                        />
                      )}
                    </>
                  )}
                </Form.Group>
              </Card.Body>
            </Card>
            {/* Location Card */}
            <Card className="mb-4">
              <Card.Header>
                <h4>Location</h4>
              </Card.Header>
              <Card.Body>
                <Form.Group
                  className="mb-3"
                  controlId="locationDetails.address"
                >
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    type="text"
                    value={propertyData.locationDetails?.address || ""}
                    onChange={handlePropertyChange}
                  />
                </Form.Group>
                <Row>
                  <Col>
                    <Form.Group
                      className="mb-3"
                      controlId="locationDetails.city"
                    >
                      <Form.Label>City</Form.Label>
                      <Form.Control
                        type="text"
                        value={propertyData.locationDetails?.city || ""}
                        onChange={handlePropertyChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Group
                      className="mb-3"
                      controlId="locationDetails.state"
                    >
                      <Form.Label>State</Form.Label>
                      <Form.Control
                        type="text"
                        value={propertyData.locationDetails?.state || ""}
                        onChange={handlePropertyChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group
                  className="mb-3"
                  controlId="locationDetails.zipCode"
                >
                  <Form.Label>Zip Code</Form.Label>
                  <Form.Control
                    type="text"
                    value={propertyData.locationDetails?.zipCode || ""}
                    onChange={handlePropertyChange}
                  />
                </Form.Group>
                <hr />
                <Form.Group
                  className="mb-3"
                  controlId="locationDetails.googleMapSrc"
                >
                  <Form.Label>Google Map URL (from embed)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Paste ONLY the https://... link from an embed code"
                    value={propertyData.locationDetails?.googleMapSrc || ""}
                    onChange={handlePropertyChange}
                  />
                </Form.Group>
                {propertyData.locationDetails?.googleMapSrc && (
                  <div className="mt-3">
                    <h5 className="mb-2">Map Preview:</h5>
                    <div className="map-preview-container">
                      <iframe
                        src={propertyData.locationDetails.googleMapSrc}
                        width="100%"
                        height="250"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Location Map Preview"
                      ></iframe>
                    </div>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <div className="d-grid mt-3 mb-5">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={Object.values(uploading).some((u) => u)}
          >
            {Object.values(uploading).some((u) => u)
              ? "Uploading..."
              : isEditing
              ? "Save All Changes"
              : "Create Property"}
          </Button>
        </div>
      </Form>

      <Modal show={showUnitModal} onHide={handleCloseUnitModal}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingUnitIndex !== null ? "Edit Unit" : "Add New Unit"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="unitType">
              <Form.Label>Unit Type (e.g., 2 BHK)</Form.Label>
              <Form.Control
                type="text"
                value={currentUnit.unitType}
                onChange={handleUnitChange}
                required
              />
            </Form.Group>
            <Row>
              <Col>
                <Form.Group className="mb-3" controlId="price">
                  <Form.Label>Price (₹)</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentUnit.price}
                    onChange={handleUnitChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group className="mb-3" controlId="area">
                  <Form.Label>Area (sqft)</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentUnit.area}
                    onChange={handleUnitChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col>
                <Form.Group className="mb-3" controlId="bedrooms">
                  <Form.Label>Bedrooms</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentUnit.bedrooms}
                    onChange={handleUnitChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group className="mb-3" controlId="bathrooms">
                  <Form.Label>Bathrooms</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentUnit.bathrooms}
                    onChange={handleUnitChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseUnitModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSaveUnit}>
            Save Unit
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default PropertyEditPage;
