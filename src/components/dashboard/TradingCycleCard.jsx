function TradingCycleCard() {
  return (
    <div className="dashboard-box">
      <h3>Current Trading Cycle</h3>

      <div className="cycle-info">
        <p>May 2026 Cycle</p>

        <p>Collection Progress</p>

        <div className="progress">
          <div className="progress-fill"></div>
        </div>

        <strong>58% Completed</strong>
      </div>
    </div>
  );
}

export default TradingCycleCard;