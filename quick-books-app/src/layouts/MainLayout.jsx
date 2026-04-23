import React from 'react';
import './MainLayout.css';
import Navbar from './Navbar';

const MainLayout = ({ children }) => {
  return (
    <div className="main-layout">
      <Navbar />
      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
