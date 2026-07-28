import { useEffect, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";

import "./customers.css";

import CustomerForm from "../../components/Customer/CustomerForm";

import {
  getCustomers,
  addCustomer,
} from "../../services/customerService";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [openForm, setOpenForm] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  async function loadCustomers() {
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load customers");
    }
  }

  async function handleSave(customer) {
    try {
      await addCustomer(customer);

      toast.success("Customer Added");

      setOpenForm(false);

      loadCustomers();
    } catch (err) {
      console.error(err);
      toast.error("Unable to save customer");
    }
  }

  const filteredCustomers = customers.filter((customer) =>
    customer.customer_name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="customers-page">

      <div className="customers-header">

        <div>
          <h1>Customers</h1>
          <p>Manage all your business customers</p>
        </div>

        <button
          className="add-btn"
          onClick={() => setOpenForm(true)}
        >
          <FiPlus />
          Add Customer
        </button>

      </div>

      <div className="search-box">

        <FiSearch />

        <input
          type="text"
          placeholder="Search customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="customer-table-card">

        <table>

          <thead>

            <tr>

              <th>Customer</th>

              <th>Phone</th>

              <th>GST</th>

              <th>Address</th>

            </tr>

          </thead>

          <tbody>

            {filteredCustomers.length === 0 ? (

              <tr>

                <td colSpan="4" className="empty">

                  No Customers Found

                </td>

              </tr>

            ) : (

              filteredCustomers.map((customer) => (

                <tr key={customer.id}>

                  <td>{customer.customer_name}</td>

                  <td>{customer.phone || "-"}</td>

                  <td>{customer.gst_number || "-"}</td>

                  <td>{customer.address || "-"}</td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <CustomerForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSave={handleSave}
      />

    </div>
  );
}

export default Customers;