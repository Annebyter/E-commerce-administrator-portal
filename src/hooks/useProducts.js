import { useState, useEffect } from "react";

function useProducts() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const response = await fetch(
      "http://localhost:3001/products"
    );

    const data = await response.json();

    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    setProducts,
    fetchProducts,
  };
}

export default useProducts;