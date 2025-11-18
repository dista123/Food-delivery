import React, { memo } from "react";
import CommonSection from "../components/UI/common-section/CommonSection";
import Helmet from "../components/Helmet/Helmet";
import "../styles/cart-page.css";
import { useSelector, useDispatch } from "react-redux";
import { Container, Row, Col } from "reactstrap";
import { cartActions } from "../store/shopping-cart/cartSlice";
import { Link } from "react-router-dom";

// Fungsi utilitas format Rupiah
const formatRupiah = (num) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(num);

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const totalAmount = useSelector((state) => state.cart.totalAmount);
  const dispatch = useDispatch();

  // ongkir dummy (disamakan dengan checkout)
  const shipping = cartItems.length > 0 ? 30000 : 0;
  const grandTotal = totalAmount + shipping;

  const clearCart = () => {
    dispatch(cartActions.clearCart());
  };

  return (
    <Helmet title="Cart">
      <CommonSection title="Your Cart" />
      <section>
        <Container>
          <Row>
            <Col lg="12">
              {cartItems.length === 0 ? (
                <h5 className="text-center">Your cart is empty</h5>
              ) : (
                <>
                  <h5 className="mb-5">Summary of your order</h5>
                  <table className="table table-borderless mb-5 align-middle">
                    <thead>
                      <tr className="text-center">
                        <th scope="col">Image</th>
                        <th scope="col">Product</th>
                        <th scope="col">Price</th>
                        <th scope="col">Qty</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <Tr key={item.id} item={item} />
                      ))}
                    </tbody>
                  </table>
                </>
              )}

              {cartItems.length > 0 && (
                <div className="mt-4">
                  <h6>
                    Subtotal:{" "}
                    <span className="cart__subtotal">
                      {formatRupiah(totalAmount)}
                    </span>
                  </h6>
                  <h6>
                    Shipping: <span>{formatRupiah(shipping)}</span>
                  </h6>
                  <h5>
                    Grand Total:{" "}
                    <span className="text-success fw-bold">
                      {formatRupiah(grandTotal)}
                    </span>
                  </h5>
                  <p className="text-muted">
                    Taxes and shipping will calculate at checkout.
                  </p>

                  <div className="cart__page-btn d-flex align-items-center gap-3 flex-wrap">
                    <Link to="/pizzas">
                      <button className="addTOCart__btn">
                        Continue Shopping
                      </button>
                    </Link>

                    <Link to="/checkout">
                      <button className="addTOCart__btn">
                        Proceed to Checkout
                      </button>
                    </Link>

                    <button
                      className="addTOCart__btn btn-danger"
                      onClick={clearCart}
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              )}
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

const Tr = memo(({ item }) => {
  const { id, image01, title, price, quantity } = item;
  const dispatch = useDispatch();

  const deleteItem = () => dispatch(cartActions.deleteItem(id));
  const increaseQty = () => dispatch(cartActions.addItem({ id, title, price, image01 }));
  const decreaseQty = () => dispatch(cartActions.removeItem(id));

  return (
    <tr>
      <td className="text-center cart__img-box">
        <img
          src={image01 || "/placeholder.png"}
          alt={title}
          style={{ width: "70px", borderRadius: "8px" }}
        />
      </td>
      <td className="text-center">{title}</td>
      <td className="text-center">{formatRupiah(price)}</td>
      <td className="text-center">
        <div className="d-flex justify-content-center align-items-center gap-2">
          <button className="qty-btn" onClick={decreaseQty} aria-label="Decrease quantity">
            −
          </button>
          <span>{quantity}</span>
          <button className="qty-btn" onClick={increaseQty} aria-label="Increase quantity">
            +
          </button>
        </div>
      </td>
      <td className="text-center cart__item-del">
        <i
          className="ri-delete-bin-line"
          onClick={deleteItem}
          style={{ cursor: "pointer", color: "red" }}
          aria-label="Delete item"
        ></i>
      </td>
    </tr>
  );
});

export default Cart;
