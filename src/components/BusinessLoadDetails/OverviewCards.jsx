import "./overviewCards.css";

function OverviewCards({ customers }) {
  const totalCustomers = customers.length;

  const totalSales = customers.reduce(
    (sum, customer) => sum + Number(customer.total_amount || 0),
    0
  );

  const collected = customers.reduce(
    (sum, customer) => sum + Number(customer.collected || 0),
    0
  );

  const pending = customers.reduce(
    (sum, customer) => sum + Number(customer.pending || 0),
    0
  );

  return (
    <div className="overview-grid">

      <div className="overview-card">

        <h4>Total Customers</h4>

        <h2>{totalCustomers}</h2>

      </div>

      <div className="overview-card">

        <h4>Total Sales</h4>

        <h2>
          ₹ {totalSales.toLocaleString("en-IN")}
        </h2>

      </div>

      <div className="overview-card">

        <h4>Collected</h4>

        <h2 style={{ color: "#16a34a" }}>
          ₹ {collected.toLocaleString("en-IN")}
        </h2>

      </div>

      <div className="overview-card">

        <h4>Pending</h4>

        <h2 style={{ color: "#dc2626" }}>
          ₹ {pending.toLocaleString("en-IN")}
        </h2>

      </div>

    </div>
  );
}

export default OverviewCards;