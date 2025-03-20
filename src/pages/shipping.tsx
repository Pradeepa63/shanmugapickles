import React from "react";

const Shipping = () => {
  return (
    <div className="container">
      <h1>Shipping & Refund Policy - Pickle Shop</h1>
      <p>We aim to provide a smooth shopping experience. Below are our shipping and refund policies.</p>

      <h2>1. Shipping Policy</h2>
      <ul>
        <li>We process and ship orders within <strong>[3] days</strong> of payment confirmation.</li>
        <li>Delivery times vary based on location.</li>
        <li>Shipping charges will be calculated at checkout.</li>
      </ul>

      <h2>2. Refund & Return Policy</h2>
      <ul>
        <li>We do not accept returns for food products unless the item is damaged or defective.</li>
        <li>If you receive a damaged product, contact us within <strong>[2] days</strong> of delivery with photos.</li>
        <li>Refunds (if applicable) will be processed within <strong>[2] days</strong>.</li>
      </ul>

      <p>For assistance, email us at <strong>shanmugapickles@gmail.com</strong>.</p>
    </div>
  );
};

export default Shipping;
