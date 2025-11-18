import React, { useState, useEffect } from "react";
import products from "../assets/fake-data/products";
import { useParams } from "react-router-dom";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/common-section/CommonSection";
import { Container, Row, Col } from "reactstrap";
import ExtraIngredient from '../components/ExtraIngredient/ExtraIngredient.jsx';
import { useDispatch, useSelector } from "react-redux";
import { cartActions } from "../store/shopping-cart/cartSlice";

import "../styles/product-details.css";
import "../styles/product-card.css";
import ProductCard from "../components/UI/product-card/ProductCard";

// Extra ingredients beserta harga dalam Rupiah
const ExtraIngredients = {
  MUSHROOMS: { name: "Mushrooms", price: 10000 },
  ONION: { name: "Onion", price: 5000 },
  PEPPER: { name: "Pepper", price: 5000 },
  PINAPPLE: { name: "Pinapple", price: 10000 },
  TUNA: { name: "Tuna", price: 20000 },
  MEAT: { name: "Meat", price: 20000 },
  CHEESE: { name: "Cheese", price: 15000 },
  HOTSAUCE: { name: "Hot Sauce", price: 5000 },
  CORN: { name: "Corn", price: 5000 }
};

const formatRp = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(number);
};

const PizzaDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const cartProducts = useSelector((state) => state.cart.cartItems);

  const product = products.find((product) => product.id === id);
  const { title, price, category, desc, image01 } = product;
  const relatedProduct = products.filter((item) => category === item.category);

  const [extraIngredients, setExtraIngredients] = useState([]);
  const [previewImg, setPreviewImg] = useState(product.image01);
  const [isUpdateNotificationDisplayed, setIsUpdateNotificationDisplayed] = useState(false);
  const [totalPrice, setTotalPrice] = useState(price);

  // Sync extraIngredients dengan cart jika sudah ada
  useEffect(() => {
    const existingProduct = cartProducts.find(item => item.id === id);
    if (existingProduct) {
      setExtraIngredients(existingProduct.extraIngredients || []);
    } else {
      setExtraIngredients([]);
    }
  }, [cartProducts, id]);

  // Update totalPrice saat extraIngredients berubah
  useEffect(() => {
    let extraPrice = extraIngredients.reduce((sum, ingredient) => {
      return sum + (ExtraIngredients[ingredient]?.price || 0);
    }, 0);
    setTotalPrice(price + extraPrice);
  }, [extraIngredients, price]);

  // Reset preview image
  useEffect(() => {
    setPreviewImg(product.image01);
    window.scrollTo(0, 0);
  }, [product]);

  // Tambah/update cart
  const addItem = () => {
    setIsUpdateNotificationDisplayed(true);
    setTimeout(() => setIsUpdateNotificationDisplayed(false), 3000);

    dispatch(
      cartActions.addItem({
        id,
        title,
        price: totalPrice,
        image01,
        extraIngredients
      })
    );
  };

  // Update extra ingredients
  const updateExtraIngredients = (ingredient) => {
    if(extraIngredients.includes(ingredient)) {
      setExtraIngredients(extraIngredients.filter(item => item !== ingredient));
    } else {
      setExtraIngredients(prev => [...prev, ingredient]);
    }
  };

  // Extra ingredients hanya untuk Pizza & Burger
  const showExtraIngredients = category.toLowerCase() === "pizza" || category.toLowerCase() === "burger";

  return (
    <Helmet title="Product-details">
      {isUpdateNotificationDisplayed && (
        <div className="updateCartNotifiation">
          <span>Berhasil memperbarui keranjang!</span>
        </div>
      )}

      <CommonSection title={title} />

      <section>
        <Container>
          <Row>
            <Col lg="2" md="2">
              <div className="product__images">
                {[product.image01, product.image02, product.image03].map((img, idx) => (
                  <div
                    key={idx}
                    className="img__item mb-3"
                    onClick={() => setPreviewImg(img)}
                  >
                    <img src={img} alt="" className="w-50" />
                  </div>
                ))}
              </div>
            </Col>

            <Col lg="4" md="4">
              <div className="product__main-img">
                <img src={previewImg} alt="" className="w-100" />
              </div>
            </Col>

            <Col lg="6" md="6">
              <div className="single__product-content">
                <h2 className="product__title mb-3">{title}</h2>
                <p className="product__price">
                  Harga: <span>{formatRp(totalPrice)}</span>
                </p>
                <p className="category mb-5">
                  Kategori: <span>{category}</span>
                </p>

                <button onClick={addItem} className="addTOCART__btn">
                  {cartProducts.find(item => item.id === id) ? 'Update Cart' : 'Tambah ke Keranjang'}
                </button>
              </div>
            </Col>

            {showExtraIngredients && (
              <Col lg='12'>
                <div className="extraIngredientsGrid">
                  {Object.keys(ExtraIngredients).map((key) => (
                    <ExtraIngredient
                      key={key}
                      ingredient={ExtraIngredients[key].name}
                      isChecked={extraIngredients.includes(key)}
                      onSelect={() => updateExtraIngredients(key)}
                    />
                  ))}
                </div>
              </Col>
            )}

            <Col lg="12">
              <h6 className="description">Deskripsi</h6>
              <div className="description__content">
                <p>{desc}</p>
              </div>
            </Col>

            <Col lg="12" className="mb-5 mt-4">
              <h2 className="related__Product-title">Mungkin kamu juga suka</h2>
            </Col>

            {relatedProduct.map((item) => (
              <Col lg="3" md="4" sm="6" xs="6" className="mb-4" key={item.id}>
                <ProductCard item={item} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default PizzaDetails;
