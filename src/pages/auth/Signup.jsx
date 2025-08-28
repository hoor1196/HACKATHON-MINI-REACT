import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from "../../store/authSlice";
import { Navigate } from "react-router-dom";

const Signup = () => {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(signupUser({ email, password, role }));
  };

  if (user) {
    if (user.role === "admin") return <Navigate to="/admin" />;
    if (user.role === "manager") return <Navigate to="/manager" />;
    return <Navigate to="/customer" />;
  }

  return (
    <div className="signup-container">
      <style>{`
        .signup-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background-color: #f3f4f6;
        }
        .signup-form {
          background: #fff;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          width: 380px;
        }
        .signup-form h2 {
          font-size: 22px;
          font-weight: bold;
          margin-bottom: 16px;
          text-align: center;
        }
        .signup-form input,
        .signup-form select {
          width: 100%;
          padding: 10px;
          margin-bottom: 12px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 14px;
        }
        .signup-form button {
          width: 100%;
          padding: 10px;
          background-color: #16a34a;
          color: #fff;
          font-size: 16px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.3s;
        }
        .signup-form button:hover {
          background-color: #15803d;
        }
        .error-msg {
          color: red;
          font-size: 14px;
          margin-bottom: 10px;
          text-align: center;
        }
      `}</style>

      <form onSubmit={handleSubmit} className="signup-form">
        <h2>Signup</h2>
        {error && <p className="error-msg">{error}</p>}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="customer">Customer</option>
          <option value="manager">Manager</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Signup"}
        </button>
      </form>
    </div>
  );
};

export default Signup;
