import React from "react";

const AnalyticsDashboard = () => {
  const stats = {
    totalUsers: 120,
    totalSales: 50000,
    activeManagers: 5,
  };

  const cardStyle = {
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
    textAlign: "center",
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "25px" }}>
        Analytics Dashboard
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        <div style={{ ...cardStyle, backgroundColor: "#3B82F6" }}>
          <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>Total Users</h3>
          <p style={{ fontSize: "28px", marginTop: "10px" }}>{stats.totalUsers}</p>
        </div>

        <div style={{ ...cardStyle, backgroundColor: "#10B981" }}>
          <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>Total Sales</h3>
          <p style={{ fontSize: "28px", marginTop: "10px" }}>${stats.totalSales}</p>
        </div>

        <div style={{ ...cardStyle, backgroundColor: "#8B5CF6" }}>
          <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>Active Managers</h3>
          <p style={{ fontSize: "28px", marginTop: "10px" }}>{stats.activeManagers}</p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
