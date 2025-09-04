import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./CartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch(addItem(product));
    setIsAdded(true);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button
        onClick={handleAddToCart}
        disabled={isAdded}
      >
        {isAdded ? "Añadido" : "Añadir a la Cesta"}
      </button>
    </div>
  );
};

export default ProductCard;
