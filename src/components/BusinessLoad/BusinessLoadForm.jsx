import { useEffect, useState } from "react";
import { getNextLoadCode } from "../../services/businessLoadService";
import "./business-load.css";

function BusinessLoadForm({ open, onClose, onSave }) {
  const [form, setForm] = useState({
    load_code: "",
    load_name: "",
    load_year: new Date().getFullYear(),
    start_date: "",
    investment: "",
    status: "Active",
  });

  useEffect(() => {
    if (!open) return;

    async function loadCode() {
      const code = await getNextLoadCode();

      setForm({
        load_code: code,
        load_name: "",
        load_year: new Date().getFullYear(),
        start_date: "",
        investment: "",
        status: "Active",
      });
    }

    loadCode();
  }, [open]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function submit(e) {
    e.preventDefault();

    if (!form.load_name.trim()) {
      alert("Load Name is required");
      return;
    }

    onSave(form);
  }

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Create Business Load</h2>

        <form onSubmit={submit}>

          <div className="form-group">
            <label>Load Code</label>
            <input
              value={form.load_code}
              disabled
            />
          </div>

          <div className="form-group">
            <label>Load Name *</label>
            <input
              name="load_name"
              value={form.load_name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              name="start_date"
              value={form.start_date}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Investment (₹)</label>
            <input
              type="number"
              name="investment"
              value={form.investment}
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
              className="save-btn"
              type="submit"
            >
              Create Load
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default BusinessLoadForm;