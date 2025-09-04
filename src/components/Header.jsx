import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="logo">
        <i className="fas fa-leaf"></i>
        <h1>Paraíso Verde</h1>
      </div>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/products">Plantas</Link>
      </nav>
      <div className="cart-icon">
        <Link to="/cart">
          <i className="fas fa-shopping-cart"></i>
          <span className="cart-count">{totalItems}</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
