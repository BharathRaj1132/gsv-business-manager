import { useState, useEffect } from "react";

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
      setForm({
        customer_name: editingCustomer.customer_name || "",
        phone: editingCustomer.phone || "",
        gst_number: editingCustomer.gst_number || "",
        address: editingCustomer.address || "",
      });
    } else {
      setForm({
        customer_name: "",
        phone: "",
        gst_number: "",
        address: "",
      });
    }
  }, [editingCustomer]);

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
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 450,
          background: "#fff",
          padding: 25,
          borderRadius: 10,
        }}
      >
        <h2>
          {editingCustomer ? "Edit Customer" : "Add Customer"}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            name="customer_name"
            placeholder="Customer Name"
            value={form.customer_name}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: 15 }}
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: 15 }}
          />

          <input
            name="gst_number"
            placeholder="GST Number"
            value={form.gst_number}
            onChange={handleChange}
            style={{ width: "100%", marginBottom: 15 }}
          />

          <textarea
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            rows={3}
            style={{ width: "100%" }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 10,
              marginTop: 20,
            }}
          >
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CustomerForm;