import React, { useContext } from 'react';
import { Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Sidebar = () => {
  const navigate = useNavigate();

  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout(); 
    navigate('/admin/login'); 
  };

  return (
    <Nav className="flex-column admin-sidebar d-flex">
      <div> 
        <div className="sidebar-header">
          <h5 className='text-white'>Admin Panel</h5>
        </div>
        <LinkContainer to="/admin/dashboard">
          <Nav.Link><i className="fas fa-tachometer-alt"></i> Dashboard</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/admin/add-property">
          <Nav.Link><i className="fas fa-plus-circle"></i> Add Property</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/admin/manage-properties">
          <Nav.Link><i className="fas fa-building"></i> Manage Properties</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/admin/bookings">
          <Nav.Link><i className="fas fa-calendar-check"></i> Bookings</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/admin/contacts">
          <Nav.Link><i className="fas fa-envelope-open-text"></i> Messages</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/admin/manage-carousel">
          <Nav.Link><i className="fas fa-images"></i> Manage Carousel</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/admin/profile">
          <Nav.Link><i className="fas fa-user-cog"></i> Profile Settings</Nav.Link>
        </LinkContainer>
      </div>

      <Nav.Link onClick={handleLogout} className="mt-auto logout-link">
        <i className="fas fa-sign-out-alt"></i> Logout
      </Nav.Link>
    </Nav>
  );
};

export default Sidebar;