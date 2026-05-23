import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const UserRoute = () => {
  const { userInfo } = useContext(AuthContext);

  // If user is logged in, allow access. If not, redirect to login page.
  return userInfo ? <Outlet /> : <Navigate to='/login' replace />;
};

export default UserRoute;