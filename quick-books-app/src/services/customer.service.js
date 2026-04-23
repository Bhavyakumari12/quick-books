import apiClient from "../utils/apiClient";
import { API_ENDPOINTS } from "../constants";
import logger from "../utils/logger";

export const fetchCustomers = async (companyId) => {
  try {
    logger.info("Fetching customers...", { companyId });
    const response = await apiClient.get(API_ENDPOINTS.GET_CUSTOMERS, {
      params: { companyId },
    });
    return response.data;
  } catch (error) {
    logger.error("Failed to fetch customers", error);
    throw error.response?.data || { message: "Failed to fetch customers" };
  }
};

export const syncCustomers = async (companyId) => {
  try {
    logger.info("Syncing customers...", { companyId });
    const response = await apiClient.post(API_ENDPOINTS.SYNC_CUSTOMERS, {}, {
      params: { companyId },
    });
    return response.data;
  } catch (error) {
    logger.error("Failed to sync customers", error);
    throw error.response?.data || { message: "Failed to sync customers" };
  }
};

export const fetchCustomersDelta = async (companyId) => {
  try {
    logger.info("Fetching customers delta...", { companyId });
    const response = await apiClient.get(API_ENDPOINTS.GET_CUSTOMERS_DELTA, {
      params: { companyId },
    });
    return response.data;
  } catch (error) {
    logger.error("Failed to fetch customers delta", error);
    throw (
      error.response?.data || { message: "Failed to fetch customers delta" }
    );
  }
};

export default {
  fetchCustomers,
  syncCustomers,
  fetchCustomersDelta,
};
