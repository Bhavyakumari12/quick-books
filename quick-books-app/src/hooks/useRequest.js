import { useState, useCallback } from 'react';

// Custom hook for handling loading and error states
export const useRequest = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const makeRequest = useCallback(async (fn, errorMessage = 'An error occurred') => {
    try {
      setLoading(true);
      setError(null);
      const result = await fn();
      return result;
    } catch (err) {
      const message = err.message || errorMessage;
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, makeRequest };
};

export default useRequest;
