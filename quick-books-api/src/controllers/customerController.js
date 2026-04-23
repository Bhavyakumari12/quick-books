import {
  fullSync as fullSyncService,
  fetchCustomers as fetchCustomersService,
} from "../services/customerService.js";
import {
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
} from "../constants/index.js";
import logger from "../utils/logger.js";

export const fetchCustomers = async (req, res) => {
  try {
    const companyId = req.query.companyId;

    console.log("Fetching customers for companyId:", companyId);
    if (!companyId) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: ERROR_MESSAGES.COMPANY_ID_REQUIRED,
      });
    }
    const customers = await fetchCustomersService(companyId);

    res.status(HTTP_STATUS.OK).json({
      success: true,
      customers: customers.customers,
      count: customers.count,
    });
  } catch (error) {
    logger.error("Error fetching customers", { error: error.message });
    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Failed to fetch customers",
      error: error.message,
    });
  }
};

export const fullSync = async (req, res) => {
  try {
    // Get companyId from query params, body, or headers
    const companyId = req.query.companyId;

    if (!companyId) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: ERROR_MESSAGES.COMPANY_ID_REQUIRED,
      });
    }

    const result = await fullSyncService(companyId);

    res.status(HTTP_STATUS.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.FULL_CUSTOMER_SYNC_COMPLETED,
      data: result,
    });
  } catch (error) {
    logger.error("Error in full customer sync controller", {
      error: error.message,
    });
    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: ERROR_MESSAGES.FAILED_SYNC_CUSTOMERS,
      error: error.message,
    });
  }
};
