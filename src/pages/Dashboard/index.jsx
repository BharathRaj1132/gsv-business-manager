import StatCard from "../../components/dashboard/StatCard";
import RecentPayments from "../../components/dashboard/RecentPayments";
import PendingCustomers from "../../components/dashboard/PendingCustomers";
import TradingCycleCard from "../../components/dashboard/TradingCycleCard";

function Dashboard() {
  return (
    <>
      <div className="dashboard-header">
        <h1>Good Evening, Bharath 👋</h1>

        <p>Here's your business summary.</p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Investment"
          value="₹71,670"
          subtitle="Current Trading Cycle"
        />

        <StatCard
          title="Sales"
          value="₹1,12,100"
          subtitle="Current Trading Cycle"
        />

        <StatCard
          title="Collected"
          value="₹65,250"
          subtitle="Received Amount"
        />

        <StatCard
          title="Pending"
          value="₹46,850"
          subtitle="Need To Collect"
        />

        <StatCard
          title="Profit"
          value="₹40,430"
          subtitle="Estimated Profit"
        />
      </div>

      <div className="dashboard-grid">
        <TradingCycleCard />

        <RecentPayments />

        <PendingCustomers />
      </div>
    </>
  );
}

export default Dashboard;