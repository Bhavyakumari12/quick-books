import Customer from "../models/Customer.js";
import { setAuthHeader, getCustomers } from "./quickbooksService.js";
import tokenService from "./tokenService.js";
import { formatDateForQuickBooks } from "../utils/dateHelper.js";
import { LOG_MESSAGES } from "../constants/index.js";
import logger from "../utils/logger.js";

export const fetchCustomers = async (companyId) => {
  try {
    logger.info(LOG_MESSAGES.FETCHING_CUSTOMERS, { companyId });

    const customers = await Customer.find({}).lean();

    return {
      success: true,
      customers,
      count: customers.length,
    };
  } catch (error) {
    logger.error(LOG_MESSAGES.ERROR_FETCHING_CUSTOMERS, {
      error: error.message,
      companyId,
    });
    throw error;
  }
};

export const fullSync = async (companyId) => {
  try {
    logger.info(LOG_MESSAGES.STARTING_FULL_CUSTOMER_SYNC, { companyId });

    const accessToken = await tokenService.getValidAccessToken(companyId);
    setAuthHeader(accessToken);

    const response = await getCustomers(companyId, {
      query: "select * from Customer",
    });

    const customers = response.QueryResponse.Customer || [];

    await Customer.deleteMany({});
    const customerDocs = customers.map((customer) => ({
      customerId: customer.Id,
      name: customer.DisplayName || customer.Name,
      email: customer.PrimaryEmailAddr?.Address || "",
      lastUpdated: new Date(customer.MetaData.LastUpdatedTime),
    }));

    await Customer.insertMany(customerDocs);

    logger.info(LOG_MESSAGES.FULL_CUSTOMER_SYNC_COMPLETED_LOG, {
      companyId,
      count: customerDocs.length,
    });

    return { success: true, count: customerDocs.length };
  } catch (error) {
    logger.error(LOG_MESSAGES.ERROR_IN_FULL_CUSTOMER_SYNC, {
      error: error.message,
      companyId,
    });
    throw error;
  }
};
