import React, { useState } from 'react';
import './LoginPage.css';
import { Button, Loader, ErrorMessage } from '../components';

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleConnectQuickBooks = async () => {
    try {
      setLoading(true);
      setError(null);

      // Redirect to backend OAuth endpoint
      // The backend will handle the OAuth flow and redirect back
      window.location.href = 'http://localhost:5000/api/auth/connect';
    } catch (err) {
      setError('Failed to connect to QuickBooks. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1>QuickBooks Integration</h1>
            <p>Connect your QuickBooks account to manage customers and invoices</p>
          </div>

          {error && (
            <ErrorMessage
              message={error}
              onDismiss={() => setError(null)}
            />
          )}

          <div className="login-body">
            {loading ? (
              <Loader text="Redirecting to QuickBooks..." />
            ) : (
              <Button
                variant="primary"
                size="lg"
                onClick={handleConnectQuickBooks}
                className="quickbooks-btn"
              >
                🔐 Login with QuickBooks
              </Button>
            )}
          </div>

          <div className="login-footer">
            <p>
              Secure login powered by QuickBooks OAuth 2.0
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
