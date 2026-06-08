import { useState } from "react";
import useProducts from "../hooks/useProducts";

function Products() {
const { products, fetchProducts } = useProducts();
const [searchTerm, setSearchTerm] = useState("");
const filteredProducts = products.filter((product) =>
  product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
);

  const updatePrice = async (id, currentPrice) => {
    const newPrice = prompt("Enter new price:", currentPrice);

    if (!newPrice) return;

    await fetch(`http://localhost:3001/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        price: Number(newPrice),
      }),
    });

    fetchProducts();
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    await fetch(`http://localhost:3001/products/${id}`, {
      method: "DELETE",
    });

    fetchProducts();
  };

  return (
    <div>
      <h1>Products</h1>
      <input
  type="text"
  placeholder="Search products..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

{filteredProducts.map((product) => (        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: KES {product.price}</p>
          <p>Category: {product.category}</p>

          <button
            onClick={() =>
              updatePrice(product.id, product.price)
            }
          >
            Update Price
          </button>

          <button
            onClick={() =>
              deleteProduct(product.id)
            }
          >
            Delete Product
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Products;