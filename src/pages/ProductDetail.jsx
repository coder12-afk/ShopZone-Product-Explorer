
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h2>Loading Product...</h2>;
  }

  if (!product || !product.id) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="product-detail">
      <img src={product.thumbnail} alt={product.title} width="300" />

      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>Rs. {Math.round(product.price * 276.70).toLocaleString("en-PK")}</h3>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetail;
