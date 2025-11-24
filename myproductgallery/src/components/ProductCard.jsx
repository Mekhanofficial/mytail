import React from "react";
import StockIndicator from "./StockIndicator";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faCreditCard } from "@fortawesome/free-solid-svg-icons";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div >
        <h2>{product.name}</h2>
       <div className="product-info">
         <p className="price">${product.price.toFixed(2)}</p>
        <StockIndicator isAvailable={product.inStock} />
       </div>
      </div>
      <div className="product-buttons">
        <button className="btn buy-btn">
          <FontAwesomeIcon icon={faCreditCard} /> Buy
        </button>
        <button className="btn cart-btn">
          <FontAwesomeIcon icon={faShoppingCart} /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
