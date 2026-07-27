const payments = [
  {
    customer: "Prakash",
    amount: "₹5,000",
    date: "22 Jul 2026",
  },
  {
    customer: "Naresh",
    amount: "₹4,150",
    date: "04 Jul 2026",
  },
  {
    customer: "Mayakaannan",
    amount: "₹5,000",
    date: "24 Jul 2026",
  },
];

function RecentPayments() {
  return (
    <div className="dashboard-box">
      <h3>Recent Payments</h3>

      {payments.map((payment, index) => (
        <div key={index} className="list-item">
          <div>
            <strong>{payment.customer}</strong>
            <p>{payment.date}</p>
          </div>

          <span>{payment.amount}</span>
        </div>
      ))}
    </div>
  );
}

export default RecentPayments;