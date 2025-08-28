import React, { useState } from "react";

const UserManagement = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Hoorain", role: "Admin" },
    { id: 2, name: "Mehwish", role: "Manager" },
    { id: 3, name: "Sara", role: "Customer" },
  ]);

  const removeUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "15px" }}>
        User Management
      </h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((u) => (
          <li
            key={u.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #ddd",
              padding: "10px 5px",
            }}
          >
            <span style={{ fontSize: "16px" }}>
              {u.name} - <strong>{u.role}</strong>
            </span>
            <button
              onClick={() => removeUser(u.id)}
              style={{
                backgroundColor: "#e63946",
                color: "white",
                border: "none",
                padding: "6px 12px",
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

export default UserManagement;
