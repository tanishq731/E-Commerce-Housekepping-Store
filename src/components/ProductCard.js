import {Link, useNavigate} from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductCard({ product }) {

  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      width: "200px",
      textAlign: "center"
    }}>
      <img src = {product.image} alt = {product.name} width = "150" />
      <h3> {product.name} </h3>
      <p> ₹{product.price} </p>

      <Link to={`/product/${product.id}`}>
      <button>View Details</button>
      </Link>

      <br></br>
      <br></br>

      <button onClick={handleAddToCart}>
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;