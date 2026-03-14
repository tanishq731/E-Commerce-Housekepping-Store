import { useContext } from "react";
import { CartContext } from "../context/CartContext";


function Cart() {

  const {cart} = useContext(CartContext);

  return (
    <div>
      <h1>Your Cart</h1>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item, index) => 
      
      <div key={index}>
        <h3>{item.name}</h3>
        <p>₹{item.price}</p>
      </div>
        
      )}
    </div>
  );
}

export default Cart;