import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <img src="https://images.unsplash.com/photo-1518495973542-4542f3678df2" alt="Plantas de interior" />
        <div className="hero-content">
          <h1>Paraíso Verde</h1>
          <p>
            En Paraíso Verde, nos dedicamos a transformar tus espacios con nuestras plantas de interior.
            Cada planta es cuidadosamente seleccionada para aportar vida, frescura y serenidad a tu hogar.
          </p>
          <Link to="/products" className="cta-button">Comenzar</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
