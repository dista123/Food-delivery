import React from "react";
import { ListGroup } from "reactstrap";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import { useDispatch, useSelector } from "react-redux";
import { cartUiActions } from "../../../store/shopping-cart/cartUiSlice";

import "../../../styles/shopping-cart.css";

const Cart = () => {
  const dispatch = useDispatch();
  const cartProducts = useSelector((state) => state.cart.cartItems);
  const subtotal = useSelector((state) => state.cart.totalAmount);

  const shippingCost = 30000; // ongkir tetap
  const totalKeseluruhan = subtotal + shippingCost;

  const toggleCart = () => {
    dispatch(cartUiActions.toggle());
  };

  // Format rupiah
  const formatRupiah = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="cart__container" onClick={toggleCart}>
      <ListGroup onClick={(event) => event.stopPropagation()} className="cart">
        <div className="cart__closeButton">
          <span onClick={toggleCart}>
            <i className="ri-close-fill"></i>
          </span>
        </div>

        <div className="cart__item-list">
          {cartProducts.length === 0 ? (
            <h6 className="text-center">Keranjang masih kosong</h6>
          ) : (
            cartProducts.map((item, index) => (
              <CartItem item={item} key={index} onClose={toggleCart} />
            ))
          )}
        </div>

        <div className="cart__bottom d-flex flex-column gap-2">
          <h6>
            Subtotal : <span>{formatRupiah(subtotal)}</span>
          </h6>
          <h6>
            Ongkir : <span>{formatRupiah(shippingCost)}</span>
          </h6>
          <h6 className="fw-bold">
            Total : <span>{formatRupiah(totalKeseluruhan)}</span>
          </h6>

          <button>
            <Link to="/checkout" onClick={toggleCart}>
              Checkout
            </Link>
          </button>
        </div>
      </ListGroup>
    </div>
  );
};

export default Cart;
