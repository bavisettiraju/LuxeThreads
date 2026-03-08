import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Try local backend first
        const res = await axios.get("http://localhost:5000/products");
        setProducts(res.data);
      } catch (err) {
        console.warn("Local backend failed, using Fake Store API", err);
        try {
          // Fallback to external API
          const resFallback = await axios.get(
            "https://fakestoreapi.com/products?limit=10"
          );
          setProducts(resFallback.data);
        } catch (errFallback) {
          console.error("Failed to fetch products from both sources", errFallback);
          setError("Failed to load products. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="text-danger">{error}</p>;
  if (products.length === 0) return <p>No products available.</p>;

  return (
    <div className="container p-4">
      <h2 className="mb-4">Top Products</h2>
      <div className="row">
        {products.map((product) => (
          <div className="col-12 col-sm-6 col-md-3 mb-4" key={product.id}>
            <div className="card shadow-sm h-100 p-2">
              <img
                src={product.image}
                alt={product.title}
                style={{ width: "100%", objectFit: "contain", height: "180px" }}
              />
              <div className="card-body">
                <h6 className="card-title">
                  {product.title.length > 50
                    ? product.title.substring(0, 50) + "…"
                    : product.title}
                </h6>
                <p className="text-muted">{product.category}</p>
                <p>
                  ⭐ {product.rating?.rate} ({product.rating?.count})
                </p>
                <p>
                  <b>${product.price}</b>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewProducts;