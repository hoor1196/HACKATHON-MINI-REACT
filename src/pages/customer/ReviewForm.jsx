import React, { useState } from "react";

const ReviewForm = () => {
  const [product, setProduct] = useState("");
  const [review, setReview] = useState("");

  const submitReview = (e) => {
    e.preventDefault();
    alert(`Review for ${product}: ${review}`);
    setProduct("");
    setReview("");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f3f4f6" }}>
      <style>
        {`
          .review-container {
            background: #fff;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
            width: 100%;
            max-width: 400px;
          }
          .review-title {
            font-size: 24px;
            font-weight: bold;
            color: #16a34a;
            margin-bottom: 20px;
            text-align: center;
          }
          .review-input, .review-textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid #ccc;
            border-radius: 8px;
            margin-bottom: 15px;
            font-size: 14px;
            transition: border 0.3s;
          }
          .review-input:focus, .review-textarea:focus {
            border-color: #16a34a;
            outline: none;
          }
          .review-btn {
            background: #16a34a;
            color: #fff;
            width: 100%;
            padding: 12px;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.3s;
          }
          .review-btn:hover {
            background: #15803d;
          }
        `}
      </style>

      <div className="review-container">
        <h2 className="review-title">Submit Review</h2>
        <form onSubmit={submitReview}>
          <input
            type="text"
            placeholder="Product Name"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="review-input"
            required
          />
          <textarea
            placeholder="Write your review"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            className="review-textarea"
            required
          />
          <button type="submit" className="review-btn">
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReviewForm;
