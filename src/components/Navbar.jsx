import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <h1 className="logo">
            <Link to="/">Franchise System</Link>
          </h1>

          {/* Links */}
          <ul className="nav-links">
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/signup">Signup</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/dashboard">Admin</Link>
            </li>
            <li>
              <Link to="/dashboard">Manager</Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Internal CSS */}
      <style>
        {`
          .navbar {
            background-color: #2563eb; /* Blue */
            color: white;
            padding: 12px 0;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          }
          .navbar-container {
            width: 90%;
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .logo a {
            text-decoration: none;
            font-size: 1.3rem;
            font-weight: bold;
            color: white;
            transition: color 0.3s ease;
          }
          .logo a:hover {
            color: #dbeafe; /* Light blue */
          }
          .nav-links {
            list-style: none;
            display: flex;
            gap: 25px;
            margin: 0;
            padding: 0;
          }
          .nav-links a {
            text-decoration: none;
            color: white;
            font-size: 1rem;
            transition: color 0.3s ease, border-bottom 0.3s ease;
          }
          .nav-links a:hover {
            color: #dbeafe; /* Light blue */
            border-bottom: 2px solid white;
            padding-bottom: 2px;
          }
        `}
      </style>
    </>
  );
};

export default Navbar;
