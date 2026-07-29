import { useEffect, useState } from "react";
import "./customer.css";

function CustomerForm({
  open,
  onClose,
  onSave,
  editingCustomer = null,
}) {
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    gst_number: "",
    address: "",
  });

  useEffect(() => {
    if (editingCustomer) {
      setForm(editingCustomer);
    } else {
      setForm({
        customer_name: "",
        phone: "",
        gst_number: "",
        address: "",
      });
    }
  }, [editingCustomer, open]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.customer_name.trim()) {
      alert("Customer Name is required");
      return;
    }

    onSave(form);
  }

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>
          {editingCustomer ? "Edit Customer" : "Add Customer"}
        </h2>

        <p className="modal-subtitle">
          Enter customer details below.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Customer Name *</label>
            <input
              name="customer_name"
              value={form.customer_name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>GST Number</label>
            <input
              name="gst_number"
              value={form.gst_number}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea
              rows="3"
              name="address"
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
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

export default CustomerForm;