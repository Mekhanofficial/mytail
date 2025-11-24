import React from "react";

const StockIndicator = ({ isAvailable }) => {
  return (
    <span style={{ color: isAvailable ? "green" : "red" }}>
      {isAvailable ? "In Stock" : "Out of Stock"}
    </span>
  );
};

export default StockIndicator;
