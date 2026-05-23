import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// Import Layouts & Guards
import Header from './components/Header';
import AdminLayout from './routing/AdminLayout'; 
import PublicLayout from './routing/PublicLayout';
import AdminRoute from './routing/AdminRoute';   

// Import Public Pages
import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import BookingPage from './pages/BookingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserProfilePage from './pages/UserProfilePage';
import UserRoute from './routing/UserRoute';

// Import Info Pages
import AboutUsPage from './pages/info/AboutUsPage';
import ContactPage from './pages/info/ContactPage';
import PrivacyPolicyPage from './pages/info/PrivacyPolicyPage';
import TermsPage from './pages/info/TermsPage';

// Import Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import ManagePropertiesPage from './pages/admin/ManagePropertiesPage';
import PropertyEditPage from './pages/admin/PropertyEditPage'; 
import BookingsListPage from './pages/admin/BookingsListPage';
import ContactsListPage from './pages/admin/ContactsListPage';
import ManageCarouselPage from './pages/admin/ManageCarouselPage';
import EditCarouselPage from './pages/admin/EditCarouselPage';
import AdminProfilePage from './pages/admin/AdminProfilePage';

const App = () => (
  <Router>
    <Header />
    {/* The main tag no longer needs padding or a container */}
    <main>
      <Routes>

        {/* --- Group 1: Public Pages (Wrapped in a Container) --- */}
        <Route element={<PublicLayout />}>
          <Route path='/' element={<HomePage />} />
          <Route path='/properties' element={<PropertiesPage />} />
          <Route path='/property/:id' element={<PropertyDetailPage />} />
          <Route path='/property/:id/book' element={<BookingPage />} />
          <Route path='/about' element={<AboutUsPage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/privacy' element={<PrivacyPolicyPage />} />
          <Route path='/terms' element={<TermsPage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<RegisterPage />} />
        </Route>

        {/* --- NEW: PROTECTED USER ROUTES --- */}
        <Route path='' element={<UserRoute />}>
          <Route element={<PublicLayout />}> {/* Use PublicLayout to keep the container and footer */}
          <Route path='/profile' element={<UserProfilePage />} />
          {/* We will add the 'My Favorites' page here later */}
          </Route>
        </Route>

        {/* --- Group 2: Admin Login Page (Standalone, No Layout) --- */}
        <Route path='/admin/login' element={<AdminLoginPage />} />

        {/* --- Group 3: Protected Admin Dashboard --- */}
        <Route path='/admin' element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path='dashboard' element={<DashboardPage />} />
            <Route path='manage-properties' element={<ManagePropertiesPage />} />
            <Route path='property/:id/edit' element={<PropertyEditPage />} />
            <Route path='add-property' element={<PropertyEditPage />} />
            <Route path='bookings' element={<BookingsListPage />} />
            <Route path='contacts' element={<ContactsListPage />} />
            <Route path='manage-carousel' element={<ManageCarouselPage />} />
            <Route path='carousel/:id/edit' element={<EditCarouselPage />} />
            <Route path='carousel/add' element={<EditCarouselPage />} />
            <Route path='profile' element={<AdminProfilePage />} />
          </Route>
        </Route>

      </Routes>
    </main>
  </Router>
);

export default App;