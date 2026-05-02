import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Clock, CreditCard, LogOut, PlusCircle, FileText } from 'lucide-react';
import axios from 'axios';

// API Configuration
const API_URL = 'http://localhost:5000/api';

// Components
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import Attendance from './components/Attendance';
import Payroll from './components/Payroll';
import Payslip from './components/Payslip';
import Login from './components/Login';

const Sidebar = () => {
  const location = useLocation();
  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="sidebar">
      <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#6366f1', marginBottom: '1rem' }}>
        PAYROLL.io
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
          <LayoutDashboard size={20} /> Dashboard
        </Link>
        <Link to="/employees" className={`nav-link ${location.pathname === '/employees' ? 'active' : ''}`}>
          <Users size={20} /> Employees
        </Link>
        <Link to="/attendance" className={`nav-link ${location.pathname === '/attendance' ? 'active' : ''}`}>
          <Clock size={20} /> Attendance
        </Link>
        <Link to="/payroll" className={`nav-link ${location.pathname === '/payroll' ? 'active' : ''}`}>
          <CreditCard size={20} /> Payroll
        </Link>
        <Link to="/payslips" className={`nav-link ${location.pathname === '/payslips' ? 'active' : ''}`}>
          <FileText size={20} /> Payslips
        </Link>
      </nav>
      <div style={{ marginTop: 'auto' }}>
        <button onClick={handleLogout} className="nav-link" style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }}>
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
};

const PrivateRoute = ({ children }) => {
  const user = localStorage.getItem('user');
  return user ? <div className="app-container"><Sidebar /><div className="main-content">{children}</div></div> : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/employees" element={<PrivateRoute><EmployeeList /></PrivateRoute>} />
        <Route path="/attendance" element={<PrivateRoute><Attendance /></PrivateRoute>} />
        <Route path="/payroll" element={<PrivateRoute><Payroll /></PrivateRoute>} />
        <Route path="/payslips" element={<PrivateRoute><Payslip /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
export { API_URL };
