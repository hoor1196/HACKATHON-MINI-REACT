import React, { useEffect, useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(saved);
  }, []);

  const removeFromCart = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const checkout = () => {
    alert("Proceeding to checkout...");
    localStorage.removeItem("cart");
    setCart([]);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p style={styles.empty}>No items in cart</p>
      ) : (
        <div style={styles.list}>
          {cart.map((item) => (
            <div key={item.id} style={styles.card}>
              <img
                src={item.img || "https://thumbs.dreamstime.com/b/unhealthy-fast-food-delivery-menu-featuring-assorted-burgers-cheeseburgers-nuggets-french-fries-soda-high-calorie-low-356045884.jpg"} // agar img nahi hogi to dummy image
                alt={item.name}
                style={styles.image}
              />
              <div style={styles.info}>
                <span style={styles.name}>{item.name}</span>
                <span style={styles.price}>${item.price}</span>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                style={styles.removeBtn}
              >
                ❌ Remove
              </button>
            </div>
          ))}
          <button onClick={checkout} style={styles.checkoutBtn}>
            ✅ Checkout
          </button>
        </div>
      )}
    </div>
  );
};

// Inline CSS styles
const styles = {
  container: {
    padding: "20px",
    maxWidth: "700px",
    margin: "0 auto",
    backgroundColor: "#f8f9fa",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  heading: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "15px",
    textAlign: "center",
  },
  empty: {
    textAlign: "center",
    fontSize: "18px",
    color: "#666",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  card: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#fff",
    borderRadius: "10px",
    padding: "10px 15px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  image: {
    width: "70px",
    height: "70px",
    borderRadius: "10px",
    objectFit: "cover",
    marginRight: "10px",
  },
  info: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  name: {
    fontSize: "16px",
    fontWeight: "600",
  },
  price: {
    fontSize: "14px",
    color: "green",
  },
  removeBtn: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  checkoutBtn: {
    marginTop: "20px",
    padding: "12px",
    backgroundColor: "#28a745",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  },
};

export default Cart;
