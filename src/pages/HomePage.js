import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <h1>Little Lemon</h1>
        <h2>Chicago</h2>
        <p className="hero-text">
          We are a family-owned Mediterranean restaurant, focused on traditional
          recipes served with a modern twist.
        </p>
        <Link to="/reservation">
          <button className="reserve-btn">Reserve a Table</button>
        </Link>
      </section>

      {/* Order Section */}
      <section className="order-section">
        <h2>Order for Delivery</h2>
        <div className="menu-items">
          <div className="card">
            <h3>Greek Salad</h3>
            <p className="description">
              A refreshing salad with crisp lettuce, olives, and feta cheese.
            </p>
            <p className="price">$12.99</p>
          </div>
          <div className="card">
            <h3>Bruschetta</h3>
            <p className="description">
              Grilled bread topped with garlic, tomatoes, olive oil, and basil.
            </p>
            <p className="price">$7.99</p>
          </div>
          <div className="card">
            <h3>Lemon Dessert</h3>
            <p className="description">
              Sweet and tangy lemon cake with whipped cream topping.
            </p>
            <p className="price">$5.50</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
