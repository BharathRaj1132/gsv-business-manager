import { FiTrash2 } from "react-icons/fi";
import "./payments.css";

function PaymentHistory({
    payments,
    onDelete,
}) {
  if (payments.length === 0) {
    return (
      <div className="payment-card">
        <div className="empty-payment">
          <h2>No Payments Yet</h2>
          <p>No payments have been received.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-card">
      <h2>Payment History</h2>

      <table className="payment-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Notes</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((payment) => (
            <tr key={payment.id}>
              <td>
                {new Date(payment.payment_date).toLocaleDateString("en-IN")}
              </td>

              <td>
                ₹ {Number(payment.amount).toLocaleString("en-IN")}
              </td>

              <td>{payment.payment_method}</td>

              <td>{payment.notes || "-"}</td>

<td>
    <button
        className="delete-btn"
        onClick={() => onDelete(payment.id)}
    >
        <FiTrash2 />
    </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentHistory;