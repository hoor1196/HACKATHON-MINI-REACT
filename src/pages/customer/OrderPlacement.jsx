import React, { useState } from "react";

const OrderPlacement = () => {
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("COD");

  const placeOrder = (e) => {
    e.preventDefault();
    alert(`Order placed with ${payment} at ${address}`);
  };

  return (
    <div>
      {/* Internal CSS */}
      <style>{`
        .order-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background-color: #f3f4f6;
        }
        .order-box {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 400px;
        }
        .order-title {
          font-size: 24px;
          font-weight: bold;
          color: #1e3a8a;
          text-align: center;
          margin-bottom: 20px;
        }
        .order-label {
          font-weight: 500;
          color: #374151;
          margin-bottom: 8px;
          display: block;
        }
        .order-input,
        .order-select {
          width: 100%;
          padding: 12px;
          border: 1px solid #ccc;
          border-radius: 8px;
          outline: none;
          transition: 0.3s;
          margin-bottom: 15px;
        }
        .order-input:focus,
        .order-select:focus {
          border-color: #2563eb;
          box-shadow: 0 0 4px #2563eb;
        }
        .order-btn {
          width: 100%;
          background: #2563eb;
          color: white;
          padding: 14px;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }
        .order-btn:hover {
          background: #1d4ed8;
        }
      `}</style>

      <div className="order-container">
        <div className="order-box">
          <h2 className="order-title">Place Your Order</h2>

          <form onSubmit={placeOrder}>
            {/* Shipping Address */}
            <label className="order-label">Shipping Address</label>
            <input
              type="text"
              placeholder="Enter your address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="order-input"
              required
            />

            {/* Payment Method */}
            <label className="order-label">Payment Method</label>
            <select
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
              className="order-select"
            >
              <option value="COD">Cash on Delivery</option>
              <option value="Card">Credit/Debit Card</option>
            </select>

            {/* Place Order Button */}
            <button type="submit" className="order-btn">
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OrderPlacement;
