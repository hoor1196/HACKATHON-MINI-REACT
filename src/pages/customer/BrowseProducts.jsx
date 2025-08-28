import React, { useState } from "react";

const BrowseProducts = () => {
  const [products] = useState([
    { id: 1, name: "Burger", price: 1200, image: "https://static.vecteezy.com/system/resources/thumbnails/044/546/137/small/delicious-burger-with-fast-food-cutlet-photo.jpeg" },
    { id: 2, name: "Pizza", price: 999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmomF1DksRYo9MLTC6zi2qx1XjX7R5PSqPYQ&s" },
    { id: 3, name: "Sandwich", price: 250, image: "https://cdn.jwplayer.com/v2/media/zYn7wjTr/poster.jpg?width=1920" },
  ]);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart`);
  };

  return (
    <div className="browse-products">
      {/* Internal CSS */}
      <style>
        {`
          .browse-products {
            padding: 24px;
            font-family: Arial, sans-serif;
          }
          .browse-products h2 {
            font-size: 22px;
            font-weight: bold;
            margin-bottom: 16px;
            text-align: center;
          }
          .product-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }
          .product-card {
            border: 1px solid #ddd;
            padding: 16px;
            border-radius: 10px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.1);
            text-align: center;
            transition: transform 0.3s;
            background: #fff;
          }
          .product-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          }
          .product-card img {
            width: 100%;
            height: 150px;
            object-fit: cover;
            border-radius: 8px;
            margin-bottom: 12px;
          }
          .product-card h3 {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 8px;
          }
          .product-card p {
            font-size: 16px;
            color: #555;
            margin-bottom: 12px;
          }
          .add-btn {
            background-color: #007bff;
            color: white;
            border: none;
            padding: 8px 14px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: bold;
            transition: 0.3s;
          }
          .add-btn:hover {
            background-color: #0056b3;
          }
        `}
      </style>

      <h2>FOODS</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button onClick={() => addToCart(p)} className="add-btn">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrowseProducts;
