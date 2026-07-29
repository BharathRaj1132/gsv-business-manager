import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import "./customerLedger.css";

import {
  getPayments,
  addPayment,
  deletePayment,
} from "../../services/paymentService";

import {
  getCustomerLedgerSummary,
} from "../../services/businessLoadCustomerService";

import PaymentForm from "../../components/Payments/PaymentForm";
import PaymentHistory from "../../components/Payments/PaymentHistory";

function CustomerLedger() {
  const { id } = useParams();

  const [summary, setSummary] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openForm, setOpenForm] = useState(false);

  useEffect(() => {
    loadLedger();
  }, [id]);

  async function loadLedger() {
    try {
      setLoading(true);

      const ledgerSummary = await getCustomerLedgerSummary(id);
      setSummary(ledgerSummary);

      const paymentData = await getPayments(id);
      setPayments(paymentData);
    } catch (error) {
      console.error(error);
      alert("Unable to load customer ledger.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(payment) {
    try {
      await addPayment({
        ...payment,
        business_load_customer_id: id,
      });

      setOpenForm(false);

      await loadLedger();
    } catch (error) {
      console.error(error);
      alert("Unable to save payment.");
    }
  }

  async function handleDelete(paymentId) {
    const ok = window.confirm(
      "Are you sure you want to delete this payment?"
    );

    if (!ok) return;

    try {
      await deletePayment(paymentId);

      await loadLedger();
    } catch (error) {
      console.error(error);
      alert("Unable to delete payment.");
    }
  }

  if (loading) {
    return (
      <div className="ledger-page">
        <h2>Loading Ledger...</h2>
      </div>
    );
  }

  return (
    <div className="ledger-page">

      <div className="ledger-header">

        <div>
          <h1>
            {summary?.customer?.customers?.customer_name}
          </h1>

          <p>
            {summary?.customer?.customers?.phone || "-"}
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setOpenForm(true)}
        >
          + Add Payment
        </button>

      </div>

      <div className="ledger-summary">

        <div className="summary-card">
          <h3>Total Sale</h3>

          <h2>
            ₹{" "}
            {summary?.totalSale.toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="summary-card">
          <h3>Collected</h3>

          <h2>
            ₹{" "}
            {summary?.collected.toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="summary-card">
          <h3>Pending</h3>

          <h2>
            ₹{" "}
            {summary?.pending.toLocaleString("en-IN")}
          </h2>
        </div>

      </div>

      <PaymentHistory
        payments={payments}
        onDelete={handleDelete}
      />

      <PaymentForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSave={handleSave}
      />

    </div>
  );
}

export default CustomerLedger;