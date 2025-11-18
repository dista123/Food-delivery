import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { AiFillCheckCircle } from "react-icons/ai";
import { cartActions } from "../store/shopping-cart/cartSlice";
import "../styles/checkout.css";

const Checkout = () => {
  const [enterName, setEnterName] = useState("");
  const [enterEmail, setEnterEmail] = useState("");
  const [enterNumber, setEnterNumber] = useState("");
  const [enterAddress, setEnterAddress] = useState("");
  const [enterCity, setEnterCity] = useState("");
  const [enterCountry, setEnterCountry] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const dispatch = useDispatch();

  // Ambil data dari Redux
  const cartItems = useSelector((state) => state.cart.cartItems);
  const subtotal = useSelector((state) => state.cart.totalAmount);

  const shippingCost = 30000;
  const totalAmount = subtotal + shippingCost;

  // Format Rupiah
  const formatRupiah = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(cartActions.clearCart());
    setSubmitted(true);
  };

  return (
    <section className="checkout">
      {!submitted ? (
        <div className="checkout__form">
          <h2 className="checkout__title">Checkout</h2>

          <form onSubmit={handleSubmit}>
            <div className="form__group">
              <input
                type="text"
                placeholder="Nama lengkap"
                value={enterName}
                onChange={(e) => setEnterName(e.target.value)}
                required
              />
            </div>

            <div className="form__group">
              <input
                type="email"
                placeholder="Email"
                value={enterEmail}
                onChange={(e) => setEnterEmail(e.target.value)}
                required
              />
            </div>

            <div className="form__group">
              <input
                type="number"
                placeholder="No. Telepon"
                value={enterNumber}
                onChange={(e) => setEnterNumber(e.target.value)}
                required
              />
            </div>

            <div className="form__group">
              <input
                type="text"
                placeholder="Alamat lengkap"
                value={enterAddress}
                onChange={(e) => setEnterAddress(e.target.value)}
                required
              />
            </div>

            <div className="form__group">
              <input
                type="text"
                placeholder="Kota"
                value={enterCity}
                onChange={(e) => setEnterCity(e.target.value)}
                required
              />
            </div>

            <div className="form__group">
              <input
                type="text"
                placeholder="Negara"
                value={enterCountry}
                onChange={(e) => setEnterCountry(e.target.value)}
                required
              />
            </div>

            <div className="form__group">
              <input
                type="text"
                placeholder="Kode Pos"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                required
              />
            </div>

            {/* Rangkuman Total */}
            <div className="checkout__summary">
              <h3>Ringkasan Pesanan</h3>

              <p><strong>Subtotal:</strong> {formatRupiah(subtotal)}</p>
              <p><strong>Ongkir:</strong> {formatRupiah(shippingCost)}</p>

              <h4>
                <strong>Total Keseluruhan:</strong> {formatRupiah(totalAmount)}
              </h4>
            </div>

            <button type="submit" className="addTOCART__btn">
              Pesan Sekarang
            </button>
          </form>
        </div>
      ) : (
        <div className="checkoutMessage">
          <div className="checkoutTitleContainer">
            <AiFillCheckCircle className="checkoutIcon" />
            <h3>Terima kasih atas pesananmu! 🎉</h3>
          </div>

          <span>Pesananmu sedang diproses dan akan segera dikirim 🚀</span>

          <div className="orderDetails">
            <h4>Detail Pemesan</h4>

            <p><strong>Nama:</strong> {enterName}</p>
            <p><strong>Email:</strong> {enterEmail}</p>
            <p><strong>No. Telepon:</strong> {enterNumber}</p>
            <p>
              <strong>Alamat:</strong> {enterAddress}, {enterCity},{" "}
              {enterCountry}, {postalCode}
            </p>

            <h4>Total Pembayaran</h4>
            <p className="finalTotal">{formatRupiah(totalAmount)}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Checkout;
