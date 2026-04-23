import React from 'react';
import './Navbar.css';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components';

const Navbar = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>QuickBooks Integration</h1>
        </div>
        {user && (
          <div className="navbar-menu">
            <span className="user-info">Welcome, {user.email || 'User'}</span>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
