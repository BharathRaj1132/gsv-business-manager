import { useNavigate } from "react-router-dom";
import { FiTrash2, FiBookOpen } from "react-icons/fi";

import "./businessLoadCustomers.css";

function BusinessLoadCustomersTable({
  customers,
  onDeleteCustomer,
}) {
  const navigate = useNavigate();

  if (customers.length === 0) {
    return (
      <div className="customer-table-card">
        <div className="empty-state">
          <h2>No Customers Added</h2>
          <p>Add your first customer to this Business Load.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="customer-table-card">

      <table className="customer-table">

        <thead>

          <tr>

            <th>Customer</th>

            <th>Phone</th>

            <th>Litres</th>

            <th>Rate</th>

            <th>Delivery</th>

            <th>Total Sale</th>

            <th>Collected</th>

            <th>Pending</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {customers.map((item) => (

            <tr key={item.id}>

              <td>
                <strong>
                  {item.customers?.customer_name}
                </strong>
              </td>

              <td>
                {item.customers?.phone || "-"}
              </td>

              <td>
                {Number(item.litres).toLocaleString("en-IN")}
              </td>

              <td>
                ₹ {Number(item.rate).toLocaleString("en-IN")}
              </td>

              <td>
                ₹ {Number(item.delivery_charge || 0).toLocaleString("en-IN")}
              </td>

              <td>
                ₹ {Number(item.total_amount).toLocaleString("en-IN")}
              </td>

              <td
                style={{
                  color: "#16a34a",
                  fontWeight: 600,
                }}
              >
                ₹ {Number(item.collected).toLocaleString("en-IN")}
              </td>

              <td
                style={{
                  color: "#dc2626",
                  fontWeight: 600,
                }}
              >
                ₹ {Number(item.pending).toLocaleString("en-IN")}
              </td>

              <td>

                <div className="customer-actions">

                  <button
                    className="ledger-btn"
                    onClick={() =>
                      navigate(`/ledger/${item.id}`)
                    }
                  >
                    <FiBookOpen />
                    Ledger
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      onDeleteCustomer(item.id)
                    }
                  >
                    <FiTrash2 />
                  </button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default BusinessLoadCustomersTable;