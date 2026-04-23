import axios from "axios";
import QUICKBOOKS_CONFIG from "../config/quickbooks.js";
import { QUICKBOOKS_HEADERS, LOG_MESSAGES } from "../constants/index.js";
import logger from "../utils/logger.js";

let client = null;

const init = () => {
  client = axios.create({
    baseURL: QUICKBOOKS_CONFIG.apiBaseUrl,
    timeout: 30000,
  });
};

export const setAuthHeader = (accessToken) => {
  const authValue = `Bearer ${accessToken}`;
  console.log(
    "Setting Authorization header, token length:",
    accessToken?.length,
  );
  client.defaults.headers.common["Authorization"] = authValue;
};

export const get = async (endpoint, params = {}, headers = {}) => {
  try {
    const requestConfig = {
      params: {
        minorversion: 75,
        ...params,
      },
      headers: {
        Accept: "application/json",
        ...headers,
      },
    };

    const response = await client.get(endpoint, requestConfig);
    return response.data;
  } catch (error) {
    logger.error(LOG_MESSAGES.QB_API_GET_ERROR, {
      endpoint,
      params,
      error: error.response?.data || error.message,
    });
    throw error;
  }
};

export const post = async (endpoint, data = {}, headers = {}) => {
  try {
    const requestConfig = {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...headers,
      },
    };

    const response = await client.post(endpoint, data, requestConfig);
    return response.data;
  } catch (error) {
    logger.error(LOG_MESSAGES.QB_API_POST_ERROR, {
      endpoint,
      data,
      error: error.response?.data || error.message,
    });
    throw error;
  }
};

export const getCustomers = async (companyId, queryParams = {}) => {
  const query = queryParams.query || "select * from Customer";
  const endpoint = `/company/${companyId}/query`;
  return get(endpoint, { query });
};

export const getInvoices = async (companyId, queryParams = {}) => {
  const query = queryParams.query || "select * from Invoice";
  const endpoint = `/company/${companyId}/query`;
  return get(endpoint, { query });
};

init();
