import apiClient from "../utils/apiClient";
import { API_ENDPOINTS } from "../constants";
import logger from "../utils/logger";

export const fetchInvoices = async (companyId) => {
  try {
    logger.info("Fetching invoices...", { companyId });
    const response = await apiClient.get(API_ENDPOINTS.GET_INVOICES, {
      params: { companyId },
    });
    return response.data;
  } catch (error) {
    logger.error("Failed to fetch invoices", error);
    throw error.response?.data || { message: "Failed to fetch invoices" };
  }
};

// Fetch all invoices
export const syncInvoices = async (companyId) => {
  try {
    logger.info("Syncing invoices...", { companyId });
    const response = await apiClient.post(API_ENDPOINTS.SYNC_INVOICES, {
      params: { companyId },
    });
    return response.data;
  } catch (error) {
    logger.error("Failed to sync invoices", error);
    throw error.response?.data || { message: "Failed to sync invoices" };
  }
};

export default {
  fetchInvoices,
  syncInvoices,
};
