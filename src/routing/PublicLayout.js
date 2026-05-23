import React from 'react';
import { Outlet } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Footer from '../components/Footer'; // 1. Import the Footer component

const PublicLayout = () => {
  return (
    <>
      <Container className="py-3">
        <Outlet />
      </Container>
      {/* 2. Add the Footer component here */}
      <Footer />
    </>
  );
};

export default PublicLayout;