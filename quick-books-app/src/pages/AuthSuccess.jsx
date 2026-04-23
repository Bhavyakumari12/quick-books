import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader, ErrorMessage } from '../components';

const AuthSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const [error, setError] = useState(null);

  useEffect(() => {
    const companyId = searchParams.get('companyId');

    if (!companyId) {
      setError('Missing company ID. Authentication failed.');
      setTimeout(() => navigate('/'), 2000);
      return;
    }

    // Store company ID and mark as authenticated
    login({
      email: 'QuickBooks User',
      companyId,
      authenticatedAt: new Date().toISOString(),
    });

    // Redirect to home page
    setTimeout(() => navigate('/home'), 500);
  }, [searchParams, navigate]);

  if (error) {
    return (
      <div style={{ padding: '2rem', maxWidth: '500px', margin: '2rem auto' }}>
        <ErrorMessage message={error} />
        <p style={{ textAlign: 'center', color: '#666' }}>
          Redirecting to login...
        </p>
      </div>
    );
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      background: '#f5f5f5'
    }}>
      <Loader size="lg" text="Completing authentication..." />
    </div>
  );
};

export default AuthSuccess;
