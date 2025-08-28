import React, { useState } from "react";

const StaffManagement = () => {
  const [staff, setStaff] = useState([
    { id: 1, name: "Hoorain", role: "Cashier" },
    { id: 2, name: "Mehwish", role: "Sales" },
    { id: 3, name: "Sadaf", role: "Inventory" },
  ]);

  const removeStaff = (id) => {
    setStaff(staff.filter((s) => s.id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "15px" }}>
        Staff Management
      </h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {staff.map((s) => (
          <li
            key={s.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #ddd",
              padding: "10px 0",
            }}
          >
            <span>{s.name} - {s.role}</span>
            <button
              onClick={() => removeStaff(s.id)}
              style={{
                backgroundColor: "red",
                color: "white",
                padding: "6px 12px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StaffManagement;
