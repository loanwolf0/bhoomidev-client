import './assets/icons/remixicon.glyph.json'
import './assets/scss/root.scss'

import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Orders from './pages/Orders';
import MainLayout from './layouts/MainLayout';
import Customers from './pages/Customers';
import Staff from './pages/Staff';
import Suppliers from './pages/Suppliers';
import Login from './pages/Login';
import Register from './pages/Register';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess } from './store/slices/authSlice';
import { jwtDecode } from 'jwt-decode';
import Area from './pages/Area';
import ManageCustomers from './pages/customers/ManageCustomers';
import ManageOrders from './pages/orders/ManageOrders';
import PaymentHistory from './pages/payments/Paymenthistory';
import CollectionSummary from './pages/payments/CollectionReport';

const PrivateRoute = ({ children }) => {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/" />;
};

const App = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

  // Check for existing token on app load
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // Verify token is not expired
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 > Date.now()) {
          dispatch(loginSuccess({ token }));
        } else {
          localStorage.removeItem('token');
        }
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
  }, [dispatch]);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <MainLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="area" element={<Area />} />
        <Route path="orders" element={<ManageOrders />} />
        <Route path="customers" element={<ManageCustomers />} />
        <Route path='payments' element={<PaymentHistory />} />
        <Route path='CollectionSummary' element={<CollectionSummary />} />
        {/* <Route path="staff" element={<Staff />} /> */}
        {/* <Route path="suppliers" element={<Suppliers />} /> */}
      </Route>
    </Routes>
  );
};

export default App; 