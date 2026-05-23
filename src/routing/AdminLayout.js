import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import Sidebar from '../pages/admin/Sidebar';

const AdminLayout = () => {
  // State to control sidebar visibility on mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    // The 'sidebar-open' class will be added/removed based on state
    <div className={`admin-layout ${isSidebarOpen ? 'sidebar-open' : ''}`}>
      <Sidebar />
      
      <main className="admin-content">
        {/* This button is ONLY visible on mobile screens */}
        <Button variant="dark" onClick={toggleSidebar} className="d-lg-none mobile-sidebar-toggle">
          <i className="fas fa-bars"></i>
        </Button>
        <Outlet />
      </main>
      
      {/* This overlay will appear on mobile when the sidebar is open */}
      {isSidebarOpen && <div className="sidebar-overlay d-lg-none" onClick={toggleSidebar}></div>}
    </div>
  );
};

export default AdminLayout;