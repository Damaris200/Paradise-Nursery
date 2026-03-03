// src/components/CartItem.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, increaseQuantity, decreaseQuantity } from "../store/CartSlice";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

const CartItem = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.cartItems);

  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if(cartItems.length === 0) {
    return (
      <div>
        <Navbar />
        <h2 style={{ textAlign: "center", marginTop: "50px" }}>Your Cart is Empty</h2>
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <Link to="/plants"><button>Continue Shopping</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        {cartItems.map((item) => (
          <div key={item.id} style={styles.card}>
            <img src={item.image} alt={item.name} style={styles.img} />
            <div>
              <h3>{item.name}</h3>
              <p>Unit Price: ${item.price}</p>
              <p>Total: ${item.price * item.quantity}</p>
              <div style={styles.buttons}>
                <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                <button onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
              </div>
            </div>
          </div>
        ))}
        <h2>Total Amount: ${totalAmount}</h2>
        <div style={{ marginTop: "20px" }}>
          <button onClick={() => alert("Checkout Coming Soon!")}>Checkout</button>
          <Link to="/plants"><button style={{ marginLeft: "10px" }}>Continue Shopping</button></Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: "20px" },
  card: { display: "flex", gap: "20px", marginBottom: "20px", border: "1px solid #ccc", padding: "10px", borderRadius: "8px" },
  img: { width: "150px", height: "150px", objectFit: "cover", borderRadius: "5px" },
  buttons: { marginTop: "10px", display: "flex", alignItems: "center", gap: "10px" }
};

export default CartItem;