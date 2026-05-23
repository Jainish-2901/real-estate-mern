import React from 'react';
import { Card, Image, Button } from 'react-bootstrap';
const API_URL = 'http://localhost:5000';

const AgentContactCard = ({ agent, propertyTitle }) => {
    if (!agent) return <Card className="text-center p-3">Agent details not available.</Card>;
    const whatsappMessage = `Hello ${agent.name}, I'm interested in the property: "${propertyTitle}".`;
    const whatsappUrl = `https://wa.me/${agent.phone}?text=${encodeURIComponent(whatsappMessage)}`;
    return (
        <Card className="shadow-sm">
            <Card.Header as="h5">Contact Agent</Card.Header>
            <Card.Body className="text-center">
                <Image src={`${API_URL}${agent.profileImage}`} roundedCircle style={{width: '100px', height: '100px', objectFit: 'cover', border: '3px solid #eee'}} className="mb-3" />
                <h4>{agent.name}</h4>
                <p className="text-muted">Your Property Consultant</p>
                <div className="d-grid gap-2">
                    <Button variant="success" href={whatsappUrl} target="_blank"><i className="fab fa-whatsapp me-2"></i>WhatsApp</Button>
                    <Button variant="outline-secondary" href={`tel:${agent.phone}`}><i className="fas fa-phone-alt me-2"></i>Call Agent</Button>
                </div>
            </Card.Body>
        </Card>
    );
};
export default AgentContactCard;