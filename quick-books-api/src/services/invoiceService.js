import Invoice from "../models/Invoice.js";
import { setAuthHeader, getInvoices } from "./quickbooksService.js";
import tokenService from "./tokenService.js";
import { LOG_MESSAGES } from "../constants/index.js";
import logger from "../utils/logger.js";

export const fetchInvoices = async (companyId) => {
  try {
    logger.info(LOG_MESSAGES.FETCHING_INVOICES, { companyId });
    const invoices = await Invoice.find({}).lean();
    return { success: true, invoices, count: invoices.length };
  } catch (error) {
    logger.error(LOG_MESSAGES.ERROR_FETCHING_INVOICES, {
      error: error.message,
      companyId,
    });
    throw error;
  }
};

export const fullSync = async (companyId) => {
  try {
    logger.info(LOG_MESSAGES.STARTING_FULL_INVOICE_SYNC, { companyId });

    const accessToken = await tokenService.getValidAccessToken(companyId);
    setAuthHeader(accessToken);

    const response = await getInvoices(companyId, {
      query: "select * from Invoice",
    });

    const invoices = response.QueryResponse.Invoice || [];

    await Invoice.deleteMany({});
    const invoiceDocs = invoices.map((invoice) => ({
      invoiceId: invoice.Id,
      customerId: invoice.CustomerRef?.value || "",
      amount: parseFloat(invoice.TotalAmt || 0),
      status: invoice.EmailStatus || "Unknown",
      invoiceDate: new Date(invoice.TxnDate),
      lastUpdated: new Date(invoice.MetaData.LastUpdatedTime),
    }));

    await Invoice.insertMany(invoiceDocs);

    logger.info(LOG_MESSAGES.FULL_INVOICE_SYNC_COMPLETED_LOG, {
      companyId,
      count: invoiceDocs.length,
    });

    return { success: true, count: invoiceDocs.length };
  } catch (error) {
    logger.error(LOG_MESSAGES.ERROR_IN_FULL_INVOICE_SYNC, {
      error: error.message,
      companyId,
    });
    throw error;
  }
};
