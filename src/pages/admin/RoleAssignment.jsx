import React, { useState } from "react";

const RoleAssignment = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Hoorain", role: "Admin" },
    { id: 2, name: "Mehwish", role: "Manager" },
    { id: 3, name: "Sara", role: "Customer" },
  ]);

  const updateRole = (id, newRole) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, role: newRole } : u
      )
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "15px" }}>
        Role Assignment
      </h2>

      {users.map((u) => (
        <div
          key={u.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #ddd",
            padding: "10px",
            marginBottom: "8px",
          }}
        >
          <span style={{ fontSize: "16px" }}>{u.name} - {u.role}</span>

          <select
            value={u.role}
            onChange={(e) => updateRole(u.id, e.target.value)}
            style={{
              border: "1px solid #ccc",
              borderRadius: "5px",
              padding: "6px 10px",
              cursor: "pointer",
              backgroundColor: "#f9f9f9",
              fontSize: "14px",
            }}
          >
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Customer">Customer</option>
          </select>
        </div>
      ))}
    </div>
  );
};

export default RoleAssignment;
