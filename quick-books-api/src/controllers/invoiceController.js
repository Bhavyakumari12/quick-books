import {
  fullSync as fullSyncService,
  fetchInvoices as fetchInvoicesService,
} from "../services/invoiceService.js";
import {
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
} from "../constants/index.js";
import logger from "../utils/logger.js";

export const fetchInvoices = async (req, res) => {
  try {
    const companyId = req.query.companyId;

    if (!companyId) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: ERROR_MESSAGES.COMPANY_ID_REQUIRED,
      });
    }

    const result = await fetchInvoicesService(companyId);

    res.status(HTTP_STATUS.OK).json(result); // { success, invoices, count }
  } catch (error) {
    logger.error("Error fetching invoices", { error: error.message });
    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Failed to fetch invoices",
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
      message: SUCCESS_MESSAGES.FULL_INVOICE_SYNC_COMPLETED,
      data: result,
    });
  } catch (error) {
    logger.error("Error in full invoice sync controller", {
      error: error.message,
    });
    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: ERROR_MESSAGES.FAILED_SYNC_INVOICES,
      error: error.message,
    });
  }
};
