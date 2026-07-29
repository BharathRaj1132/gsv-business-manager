import { useEffect, useMemo, useState } from "react";
import "./businessLoadCustomers.css";

import { getCustomers } from "../../services/customerService";

function BusinessLoadCustomerForm({
  open,
  onClose,
  onSave,
  businessLoadId,
}) {
  const [customers, setCustomers] = useState([]);

  const initialForm = {
    customer_id: "",
    litres: "",
    rate: "",
    delivery_charge: "",
  };

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (!open) return;

    loadCustomers();
  }, [open]);

  async function loadCustomers() {
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (error) {
      console.error(error);
      alert("Unable to load customers.");
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  const totalAmount = useMemo(() => {
    const litres = Number(form.litres || 0);
    const rate = Number(form.rate || 0);
    const delivery = Number(form.delivery_charge || 0);

    return litres * rate + delivery;
  }, [form]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.customer_id) {
      alert("Please select a customer.");
      return;
    }

    if (!form.litres) {
      alert("Please enter litres.");
      return;
    }

    if (!form.rate) {
      alert("Please enter rate.");
      return;
    }

    try {
      await onSave({
        business_load_id: businessLoadId,
        customer_id: form.customer_id,
        litres: Number(form.litres),
        rate: Number(form.rate),
        delivery_charge: Number(form.delivery_charge || 0),
        total_amount: totalAmount,
      });

      setForm(initialForm);

      onClose();
    } catch (error) {
      console.error(error);
    }
  }

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add Customer to Business Load</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Customer</label>

            <select
              name="customer_id"
              value={form.customer_id}
              onChange={handleChange}
              required
            >
              <option value="">Select Customer</option>

              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.customer_name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Litres</label>

            <input
              type="number"
              name="litres"
              value={form.litres}
              onChange={handleChange}
              placeholder="Enter litres"
              required
            />
          </div>

          <div className="form-group">
            <label>Rate (₹ / Litre)</label>

            <input
              type="number"
              name="rate"
              value={form.rate}
              onChange={handleChange}
              placeholder="Enter rate"
              required
            />
          </div>

          <div className="form-group">
            <label>Delivery Charge (₹)</label>

            <input
              type="number"
              name="delivery_charge"
              value={form.delivery_charge}
              onChange={handleChange}
              placeholder="0"
            />
          </div>

          <div className="form-group">
            <label>Total Amount</label>

            <input
              type="text"
              value={`₹ ${totalAmount.toLocaleString("en-IN")}`}
              disabled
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
              Save Customer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BusinessLoadCustomerForm;