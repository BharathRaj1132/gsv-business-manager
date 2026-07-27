const customers = [
  {
    name: "Prakash",
    pending: "₹14,400",
  },
  {
    name: "Naresh",
    pending: "₹12,650",
  },
  {
    name: "Ramesh",
    pending: "₹9,400",
  },
];

function PendingCustomers() {
  return (
    <div className="dashboard-box">
      <h3>Outstanding Customers</h3>

      {customers.map((customer, index) => (
        <div key={index} className="list-item">
          <strong>{customer.name}</strong>

          <span>{customer.pending}</span>
        </div>
      ))}
    </div>
  );
}

export default PendingCustomers;