import React from 'react';
import { Card } from 'react-bootstrap';

const StatCard = ({ title, value, icon, color }) => {
  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h5 className="text-muted">{title}</h5>
            <h2 className="fw-bold">{value}</h2>
          </div>
          <div className="fs-1" style={{ color }}>
            <i className={`fas ${icon}`}></i>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default StatCard;