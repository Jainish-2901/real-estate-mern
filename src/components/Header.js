import React, { useContext } from 'react';
import { Navbar, Nav, Container, Image, NavDropdown } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
// 1. Import useNavigate to handle the redirect
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; 

const BACKAPI_URL = 'http://localhost:5000';

const Header = () => {
    // 2. Initialize the navigate function
    const navigate = useNavigate();
    const { userInfo, logout } = useContext(AuthContext);

    // 3. Update the logout handler to include navigation
    const handleLogout = () => {
        logout(); // This clears context and localStorage
        navigate('/'); // This redirects the user to the homepage
    };

    return (
        <Navbar className="main-navbar" variant="dark" expand="lg" collapseOnSelect sticky="top">
            <Container>
                <LinkContainer to='/'>
                    <Navbar.Brand>
                        <Image src="/logo.png" alt="MERN Estate Logo" style={{ height: '30px', marginRight: '10px' }} />
                        MERN Estate
                    </Navbar.Brand>
                </LinkContainer>
                
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                
                <Navbar.Collapse id="basic-navbar-nav">
                    {/* Main navigation links pushed to the left */}
                    {/* Main navigation links */}
                    <Nav className="ms-auto">
                      
                        <LinkContainer to='/'>
                            <Nav.Link><i className="fas fa-home me-2"></i>Home</Nav.Link>
                        </LinkContainer>

                        <LinkContainer to='/properties'>
                            <Nav.Link><i className="fas fa-building me-2"></i>Properties</Nav.Link>
                        </LinkContainer>
                        
                        <LinkContainer to='/about'>
                            <Nav.Link><i className="fas fa-info-circle me-2"></i>About Us</Nav.Link>
                        </LinkContainer>

                        <LinkContainer to='/contact'>
                            <Nav.Link><i className="fas fa-envelope me-2"></i>Contact</Nav.Link>
                        </LinkContainer>

                        {/* --- THIS IS THE NEW DROPDOWN MENU --- */}
                        <NavDropdown title={
                            <>
                                <i className="fas fa-file-alt me-2"></i>Pages
                            </>
                        } id="pages-nav-dropdown">
                             <LinkContainer to="/privacy">
                                <NavDropdown.Item>
                                    <i className="fas fa-shield-alt me-2"></i>
                                    Privacy Policy
                                </NavDropdown.Item>
                            </LinkContainer>
                            <LinkContainer to="/terms">
                                <NavDropdown.Item>
                                    <i className="fas fa-gavel me-2"></i>
                                    Terms of Service
                                </NavDropdown.Item>
                            </LinkContainer>
                        </NavDropdown>
                        
                    </Nav>

                    {/* User menu on the far right */}
                    <Nav>
                        {userInfo ? (
                          // If a user is logged in
                          <NavDropdown 
                              title={
                                  <>
                                      <Image 
                                          src={userInfo.profileImage && userInfo.profileImage.startsWith('/uploads') ? `${BACKAPI_URL}${userInfo.profileImage}` : (userInfo.profileImage || `${BACKAPI_URL}/uploads/default-avatar.png`)}
                                          roundedCircle 
                                          style={{ width: '30px', height: '30px', objectFit: 'cover', marginRight: '10px' }} 
                                      />
                                      {userInfo.name}
                                  </>
                              } 
                              id="user-menu"
                              align="end"
                          >
                              {userInfo.isAdmin ? (
                                  // --- MENU ITEMS FOR ADMIN ---
                                  // No logout button here, as it's in the sidebar
                                  <>
                                      <LinkContainer to="/admin/dashboard">
                                          <NavDropdown.Item>
                                              <i className="fas fa-tachometer-alt me-2"></i>Dashboard
                                          </NavDropdown.Item>
                                      </LinkContainer>
                                      <LinkContainer to="/admin/profile">
                                          <NavDropdown.Item>
                                              <i className="fas fa-user-cog me-2"></i>Profile Settings
                                          </NavDropdown.Item>
                                      </LinkContainer>
                                  </>
                              ) : (
                                  // --- MENU ITEMS FOR REGULAR USER ---
                                  // Logout button IS included here
                                  <>
                                      <LinkContainer to="/profile">
                                          <NavDropdown.Item>
                                              <i className="fas fa-user-edit me-2"></i>My Profile
                                          </NavDropdown.Item>
                                      </LinkContainer>
                                      <NavDropdown.Divider />
                                      <NavDropdown.Item onClick={handleLogout}>
                                          <i className="fas fa-sign-out-alt me-2"></i>Logout
                                      </NavDropdown.Item>
                                  </>
                              )}
                          </NavDropdown>
                      ) : (
                          // If no user is logged in
                          <NavDropdown 
                              title={<i className="fas fa-user-circle fa-lg"></i>} 
                              id="user-menu-logged-out"
                              align="end"
                          >
                              <LinkContainer to="/login">
                                  <NavDropdown.Item>Login</NavDropdown.Item>
                              </LinkContainer>
                              <LinkContainer to="/register">
                                  <NavDropdown.Item>Sign Up</NavDropdown.Item>
                              </LinkContainer>
                          </NavDropdown>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;