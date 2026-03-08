import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);

useEffect(() => {
    axios.get(`http://localhost:5000/products`)
    .then((res => {
      setProducts(res.data);
    }))
    .catch((err) => {
      console.log(err);
    })
  }
)
 // <-- FIXED here

  return (
    <main className="bg-light text-dark">
      <section className="container py-5">
        <header className="text-center mb-5">
          <h1 className="fw-bold">Our Collection</h1>
          <p className="text-secondary">Timeless silhouettes, sustainable fabrics, effortless style.</p>
        </header>

        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text-muted">
                    <del>{product.price * 1.5}</del> {product.price}/- only
                  </p>
                  <Link to={`/productDetails/${product.id}`}>
                    <button className="btn btn-dark mt-auto">View Details</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <footer className="mt-5 text-muted small text-center">
          <p>&copy; {new Date().getFullYear()} LuxeThread — All rights reserved.</p>
        </footer>
      </section>
    </main>
  );
}
