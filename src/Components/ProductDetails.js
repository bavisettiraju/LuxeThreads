import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:5000/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);  // <-- FIXED here

  return (
    <div className='container p-5'>
      <h2>{product.name}</h2>
      <p>{product.price}/- only</p>
      <p>100% {product.material}</p>
      <p>{product.description}</p>
    </div>
  );
};

export default ProductDetails;
