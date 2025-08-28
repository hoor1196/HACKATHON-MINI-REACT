import React, { useState } from "react";

const InventoryManagement = () => {
  const [products, setProducts] = useState([
    { id: 1, name: "cold drink", stock: 10 },
    { id: 2, name: "juices", stock: 5 },
  ]);
  const [newProduct, setNewProduct] = useState("");

  const addProduct = () => {
    if (newProduct.trim() === "") return;
    setProducts([...products, { id: Date.now(), name: newProduct, stock: 0 }]);
    setNewProduct("");
  };

  const increaseStock = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, stock: p.stock + 1 } : p
      )
    );
  };

  return (
    <div>
      {/* Internal CSS */}
      <style>{`
        .container {
          padding: 24px;
          font-family: Arial, sans-serif;
        }
        .heading {
          font-size: 22px;
          font-weight: bold;
          margin-bottom: 16px;
          color: #2c3e50;
        }
        .input-area {
          margin-bottom: 16px;
          display: flex;
          gap: 8px;
        }
        .input-area input {
          flex: 1;
          padding: 8px;
          border: 1px solid #ccc;
          border-radius: 6px;
        }
        .btn-add {
          background-color: #16a34a;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
        }
        .btn-add:hover {
          background-color: #15803d;
        }
        .product-list {
          list-style: none;
          padding: 0;
        }
        .product-item {
          display: flex;
          justify-content: space-between;
          padding: 10px;
          border-bottom: 1px solid #ddd;
        }
        .btn-increase {
          background-color: #2563eb;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          cursor: pointer;
        }
        .btn-increase:hover {
          background-color: #1e40af;
        }
      `}</style>

      <div className="container">
        <h2 className="heading">Inventory Management</h2>

        <div className="input-area">
          <input
            type="text"
            placeholder="Add New Product"
            value={newProduct}
            onChange={(e) => setNewProduct(e.target.value)}
          />
          <button onClick={addProduct} className="btn-add">
            Add
          </button>
        </div>

        <ul className="product-list">
          {products.map((p) => (
            <li key={p.id} className="product-item">
              {p.name} - Stock: {p.stock}
              <button
                onClick={() => increaseStock(p.id)}
                className="btn-increase"
              >
                +
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default InventoryManagement;
