import { useState } from "react";
import "./payments.css";

function PaymentForm({ open, onClose, onSave }) {
  const initialForm = {
    payment_date: new Date().toISOString().split("T")[0],
    amount: "",
    payment_method: "Cash",
    notes: "",
  };

  const [form, setForm] = useState(initialForm);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.amount || Number(form.amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    try {
      await onSave({
        payment_date: form.payment_date,
        amount: Number(form.amount),
        payment_method: form.payment_method,
        notes: form.notes,
      });

      setForm(initialForm);
    } catch (error) {
      console.error(error);
      alert("Failed to save payment.");
    }
  }

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Add Payment</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Date</label>

            <input
              type="date"
              name="payment_date"
              value={form.payment_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>

            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              required
            />
          </div>

          <div className="form-group">
            <label>Payment Method</label>

            <select
              name="payment_method"
              value={form.payment_method}
              onChange={handleChange}
            >
              <option>Cash</option>
              <option>UPI</option>
              <option>Bank Transfer</option>
              <option>Cheque</option>
            </select>
          </div>

          <div className="form-group">
            <label>Notes</label>

            <textarea
              name="notes"
              rows="3"
              value={form.notes}
              onChange={handleChange}
              placeholder="Optional notes..."
            />
          </div>

          <div className="form-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={() => {
                setForm(initialForm);
                onClose();
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              Save Payment
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default PaymentForm;