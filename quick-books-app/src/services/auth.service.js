import apiClient from '../utils/apiClient';
import { API_ENDPOINTS } from '../constants';
import logger from '../utils/logger';

// Connect to QuickBooks OAuth
export const connectToQuickBooks = async () => {
  try {
    logger.info('Connecting to QuickBooks...');
    const response = await apiClient.get(API_ENDPOINTS.CONNECT);
    return response.data;
  } catch (error) {
    logger.error('Failed to connect to QuickBooks', error);
    throw error.response?.data || { message: 'Failed to connect to QuickBooks' };
  }
};

// Logout user
export const logout = async () => {
  try {
    logger.info('Logging out...');
    const response = await apiClient.post(API_ENDPOINTS.LOGOUT);
    return response.data;
  } catch (error) {
    logger.error('Failed to logout', error);
    throw error.response?.data || { message: 'Failed to logout' };
  }
};

export default {
  connectToQuickBooks,
  logout,
};
