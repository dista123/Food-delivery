import React from "react";
import PropTypes from "prop-types";

import "../../../styles/product-card.css";
import { useDispatch } from "react-redux";
import { cartActions } from "../../../store/shopping-cart/cartSlice";
import { Link } from "react-router-dom";

const ProductCard = ({ item }) => {
  const { id, title, image01, price, extraIngredients } = item;
  const dispatch = useDispatch();

  // fungsi buat nambahin produk ke cart
  const addToCart = () => {
    dispatch(
      cartActions.addItem({
        id,
        title,
        image01,
        price,
        extraIngredients,
      })
    );
  };

  return (
    <div className="product__item d-flex flex-column justify-content-between">
      <div className="product__content text-center">
        {/* Alt dinamis biar SEO & aksesibilitas oke */}
        <img className="product__img" src={image01} alt={title} />
        <h5>
          <Link to={`/pizzas/${id}`}>{title}</Link>
        </h5>
      </div>

      <div className="product__footer d-flex flex-column align-items-center justify-content-between mt-3">
        {/* harga tampil pake Rp */}
        <span className="product__price mb-2">Rp {price.toLocaleString("id-ID")}</span>
        <button className="add-to-cart-btn" onClick={addToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

// Validasi props
ProductCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    image01: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    extraIngredients: PropTypes.array,
  }).isRequired,
};
