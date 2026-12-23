import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart, decrementCart, incrementCart, removeFromCart } from "./CartSlice";
import "./Cart.css";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import { QRCode } from "react-qr-code";

function Cart() {

  // Gets cart items from the Redux store
  let cartItems = useSelector((globalState) => globalState.cart || []);

  // Calculates the total amount using price and quantity
  let totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Used to dispatch cart actions
  let dispatch = useDispatch();

  // Displays all cart details and payment information
  return (
    <div className="cart-container">

      <h1>🛒 My Cart Details</h1>

      {/* Displays notification messages for cart actions */}
      <ToastContainer position="top-right" autoClose={5000} />

      {/* Clears all products from the cart */}
      <button onClick={() => {
        dispatch(clearCart());
        toast.error(`Cart Clear....!`);
      }}>
        Clear Cart
      </button>

      {/* Checks whether the cart is empty or contains products */}
      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (

        // Displays each cart product using map()
        cartItems.map((item) => (

          <div className="cart-item" key={item.id}>

            <h3>Product Name: {item.name}</h3>

            <h3>Price: ₹{item.price}</h3>

            <h3>Quantity: {item.quantity}</h3>

            {/* Calculates the total price of each product */}
            <h3>
              Total Price: ₹{item.price * item.quantity}
            </h3>

            {/* Removes the selected product from the cart */}
            <button onClick={() => {
              dispatch(removeFromCart(item));
              toast.error(`Product ${item.name} removed from cart successfully!`);
            }}>
              Remove
            </button>

            {/* Increases the quantity of the selected product */}
            <button onClick={() => {
              dispatch(incrementCart(item));
              toast.error(`Product ${item.name} Increment to cart successfully!`);
            }}>
              +
            </button>

            {/* Decreases the quantity of the selected product */}
            <button onClick={() => {
              dispatch(decrementCart(item));
              toast.error(`Product ${item.name} Decrement from cart successfully!`);
            }}>
              -
            </button>

          </div>
        ))

      )}

      {/* Displays the final amount of all cart products */}
      <h1>The total Amount {totalAmount}</h1>

      {/* Generates a UPI payment QR code using the cart total */}
      <QRCode
        value={`upi://pay?pa=7995272062-2@ybl&pn=FreshMart&am=${totalAmount.toFixed(2)}&cu=INR`}
      />

    </div>
  );
}

export default Cart;