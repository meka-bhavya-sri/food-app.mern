
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} from './CartSlice';
import './Cart.css';

function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <div className="cart-header">
        <h1>My Cart 🛒</h1>
        <p>{totalItems} items in your cart</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add your favourite Veg or Non-Veg dishes.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">

            {cart.map((item) => (
              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price} each</p>
                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>
                </div>

                <div className="cart-quantity">
                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity(item.name))
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.name))
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="cart-remove"
                  onClick={() =>
                    dispatch(removeFromCart(item.name))
                  }
                >
                  Remove
                </button>

              </div>
            ))}

          </div>

          <div className="cart-total">
            <h2>Order Summary</h2>

            <div>
              <span>Total Items</span>
              <strong>{totalItems}</strong>
            </div>

            <div>
              <span>Total Amount</span>
              <strong>₹{totalPrice}</strong>
            </div>
          </div>
        </>
      )}

    </div>
  );
}

export default Cart;
