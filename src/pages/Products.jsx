import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Espada de San Jorge", price: 15, image: "https://images.unsplash.com/photo-1598698982309-d1b1abd2c4d2", category: "Purificadoras" },
  { id: 2, name: "Clorofito", price: 12, image: "https://images.unsplash.com/photo-1603792260733-3e9be250a52f", category: "Purificadoras" },
  { id: 3, name: "Lavanda", price: 10, image: "https://images.unsplash.com/photo-1526656758592-6d05b8d0e42b", category: "Aromáticas" },
  { id: 4, name: "Orquídea", price: 20, image: "https://images.unsplash.com/photo-1576568587533-88b676c981d2", category: "Decorativas" },
  { id: 5, name: "Cactus", price: 8, image: "https://images.unsplash.com/photo-1580937573283-5b71a1b32225", category: "Resistentes" },
  { id: 6, name: "Helecho", price: 14, image: "https://images.unsplash.com/photo-1596572638352-32d39d266f1b", category: "Decorativas" },
];

const Products = () => {
  const purificadoras = products.filter(product => product.category === "Purificadoras");
  const aromaticas = products.filter(product => product.category === "Aromáticas");
  const decorativas = products.filter(product => product.category === "Decorativas");

  return (
    <div className="products">
      <h2>Plantas de Interior</h2>

      <div className="product-category">
        <h3>Purificadoras</h3>
        <div className="product-grid">
          {purificadoras.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="product-category">
        <h3>Aromáticas</h3>
        <div className="product-grid">
          {aromaticas.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="product-category">
        <h3>Decorativas</h3>
        <div className="product-grid">
          {decorativas.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
