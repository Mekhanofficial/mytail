import React from 'react'
import ProductCard from '../ProductCard';

export default function Products() {
      const products = [
        { id: 1, name: "Wireless Headphones", price: 99.99, inStock: true, image: "/images/img1.jpg" },
        { id: 2, name: "Smart Watch", price: 199.99, inStock: false, image: "/images/img2.jpg" },
        { id: 3, name: "Bluetooth Speaker", price: 49.99, inStock: true, image: "/images/img3.jpg" },
      ];
  return (
      <div className="app-container">
          <div className="gallery">
      <h1>Product Gallery</h1>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      </div>
    
  )
}
