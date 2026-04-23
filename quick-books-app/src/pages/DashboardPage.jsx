import React, { useState, useCallback, useEffect } from "react";
import "./DashboardPage.css";
import { Button, Table, Loader, ErrorMessage } from "../components";
import { formatDate, formatCurrency } from "../utils/formatters";
import { useAuth } from "../context/AuthContext";
import * as customerService from "../services/customer.service";
import * as invoiceService from "../services/invoice.service";

const DashboardPage = () => {
  const { user } = useAuth();
  const companyId = user?.companyId;
  const [customers, setCustomers] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState({});
  const [error, setError] = useState(null);

  const handleFetchCustomers = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, customers: true }));
      setError(null);
      const response = await customerService.fetchCustomers(companyId);
      setCustomers(response.customers || []);
    } catch (err) {
      setError(
        "Failed to fetch customers: " + (err.message || "Unknown error"),
      );
    } finally {
      setLoading((prev) => ({ ...prev, customers: false }));
    }
  }, [companyId]);

  const handleSyncCustomers = async () => {
    try {
      setLoading((prev) => ({ ...prev, syncCustomers: true }));
      setError(null);
      await customerService.syncCustomers(companyId); // returns { success, count }
      await handleFetchCustomers(); // refresh list
    } catch (err) {
      setError("Failed to sync customers: " + (err.message || "Unknown error"));
    } finally {
      setLoading((prev) => ({ ...prev, syncCustomers: false }));
    }
  };

  const handleFetchInvoices = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, invoices: true }));
      setError(null);
      const response = await invoiceService.fetchInvoices(companyId);
      setInvoices(response.invoices || []);
    } catch (err) {
      setError("Failed to fetch invoices: " + (err.message || "Unknown error"));
    } finally {
      setLoading((prev) => ({ ...prev, invoices: false }));
    }
  }, [companyId]);

  // Full Sync Invoices
  const handleFullSyncInvoices = useCallback(async () => {
    try {
      setLoading((prev) => ({ ...prev, syncInvoices: true }));
      setError(null);
      const response = await invoiceService.fetchInvoices(companyId);
      handleFetchInvoices();
    } catch (err) {
      setError("Failed to sync invoices: " + (err.message || "Unknown error"));
    } finally {
      setLoading((prev) => ({ ...prev, syncInvoices: false }));
    }
  }, [companyId]);

  useEffect(() => {
    if (companyId) {
      handleFetchCustomers();
      handleFetchInvoices();
    }
  }, [companyId, handleFetchCustomers, handleFetchInvoices]);

  const customerColumns = [
    {
      key: "name",
      label: "Name",
    },
    {
      key: "email",
      label: "Email",
    },
    {
      key: "updatedAt",
      label: "Last Updated",
      render: (value) => formatDate(value),
    },
  ];

  const invoiceColumns = [
    {
      key: "docNumber",
      label: "Invoice ID",
    },
    {
      key: "customerId",
      label: "Customer ID",
    },
    {
      key: "totalAmt",
      label: "Amount",
      render: (value) => formatCurrency(value),
    },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <span className={`status status-${value?.toLowerCase()}`}>{value}</span>
      ),
    },
    {
      key: "txnDate",
      label: "Invoice Date",
      render: (value) => formatDate(value),
    },
    {
      key: "updatedAt",
      label: "Last Updated",
      render: (value) => formatDate(value),
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Manage your QuickBooks data</p>
      </div>

      {error && (
        <ErrorMessage message={error} onDismiss={() => setError(null)} />
      )}

      <div className="dashboard-actions">
        <div className="action-group">
          <h3>Sync Operations</h3>
          <div className="button-group">
            <Button
              variant="primary"
              loading={loading.syncCustomers}
              onClick={handleSyncCustomers}
            >
              Full Sync Customers
            </Button>
            <Button
              variant="primary"
              loading={loading.syncInvoices}
              onClick={handleFullSyncInvoices}
            >
              Full Sync Invoices
            </Button>
          </div>
        </div>
      </div>

      <section className="data-section">
        <h2>Customers</h2>
        <Table
          columns={customerColumns}
          data={customers}
          loading={loading.customers}
          empty={!loading.customers && customers.length === 0}
        />
      </section>

      {/* Invoices Section */}
      <section className="data-section">
        <h2>Invoices</h2>
        <Table
          columns={invoiceColumns}
          data={invoices}
          loading={loading.invoices}
          empty={!loading.invoices && invoices.length === 0}
        />
      </section>
    </div>
  );
};

export default DashboardPage;
