import React, { useState } from "react";

const SalesReports = () => {
  const [sales] = useState([
    { id: 1, product: "Pizza ", amount: 1200, date: "2025-08-01" },
    { id: 2, product: "drinkss", amount: 1100, date: "2025-08-02" },
  ]);

  const totalSales = sales.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "15px" }}>
        Sales Reports
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          border: "1px solid #ccc",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Product</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Amount ($)</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id}>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{s.product}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{s.amount}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{s.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ fontSize: "18px", fontWeight: "bold", marginTop: "20px" }}>
        Total Sales: ${totalSales}
      </h3>
    </div>
  );
};

export default SalesReports;
