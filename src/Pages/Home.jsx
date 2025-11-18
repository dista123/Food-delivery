import React, { useState } from "react";
import Helmet from "../components/Helmet/Helmet.jsx";
import { Container, Row, Col } from "reactstrap";
import { Link } from "react-router-dom";

import Category from "../components/UI/category/Category";
import guyImg from "../assets/images/delivery-guy.png";
import TestimonialSlider from "../components/UI/slider/TestimonialSlider.jsx";
import testimonialImg from "../assets/images/network.png"; // ✅ dipakai di bawah

// service images
import serviceImg01 from "../assets/images/service-01.png";
import serviceImg02 from "../assets/images/service-02.png";
import serviceImg03 from "../assets/images/service-03.png";

// why tasty image
import whyImg from "../assets/images/location.png";

// products & product card
import products from "../assets/fake-data/products";
import ProductCard from "../components/UI/product-card/ProductCard";

import "../styles/hero-section.css";

const Home = () => {
  const [filter, setFilter] = useState("ALL");
  const [filteredProducts, setFilteredProducts] = useState(products.slice(0, 8)); // default 8 produk

  const handleFilter = (type) => {
    setFilter(type);

    if (type === "ALL") {
      setFilteredProducts(products.slice(0, 8));
    } else {
      const filtered = products.filter(
        (item) => item.category.toLowerCase() === type.toLowerCase()
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <Helmet title="Home">
      {/* Hero Section */}
      <section className="hero">
        <Container>
          <Row className="align-items-center">
           {/* Left content */}
<Col lg="6" md="6">
  <div className="hero__content">
    <h5 className="mb-3">🚀 Order gampang, delivery ngebut!</h5>
    <h1 className="mb-4 hero__title">
      <span>Enjoy</span> your{" "}
      <span className="highlight">fav Pizza</span> <br />
      anytime, anywhere 🍕🔥
    </h1>
    <p className="hero__desc mb-4">
      Fresh banget, topping full, cheesy to the max!  
      Klik aja, craving langsung kelar ✨
    </p>

    <div className="hero__btns d-flex gap-3">
      <Link to="/pizzas" className="order__btn">
        Order Now <i className="ri-arrow-right-s-line"></i>
      </Link>
     <Link to="/about" className="learn__btn">
  Chill & Learn More
</Link>

    </div>
  </div>
</Col>


            {/* Right image */}
            <Col lg="6" md="6">
              <div className="hero__img text-center">
                <img src={guyImg} alt="delivery-guy" className="w-100" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Category Section */}
      <section className="pt-5 pb-5">
        <Category />
      </section>

     {/* What We Serve Section */}
<section className="services">
  <Container>
    <Row className="mb-5 text-center">
      <Col lg="12">
        <h5 className="section__subtitle">What we serve</h5>
        <h2 className="section__title">
          Chill at home aja <br /> <span>we got you covered</span>
        </h2>
        <p className="section__desc">
          Lagi mager keluar? No worries, makanan enak tetep nyampe ke kamu. <br />
          Stay comfy, we handle the rest ✨
        </p>
      </Col>
    </Row>

    <Row>
      <Col lg="4" md="6" sm="12" className="mb-4">
        <div className="service__item text-center px-4 py-3">
          <img src={serviceImg01} alt="service-01" className="service__img" />
          <h5>Quick Delivery 🚀</h5>
          <p>
            Hot & fresh sampe depan pintu, no drama no lama.
          </p>
        </div>
      </Col>

      <Col lg="4" md="6" sm="12" className="mb-4">
        <div className="service__item text-center px-4 py-3">
          <img src={serviceImg02} alt="service-02" className="service__img" />
          <h5>Super Dine In 🍽️</h5>
          <p>
            Vibes cozy, food lezat, tempatnya chill banget buat nongkrong.
          </p>
        </div>
      </Col>

      <Col lg="4" md="6" sm="12" className="mb-4">
        <div className="service__item text-center px-4 py-3">
          <img src={serviceImg03} alt="service-03" className="service__img" />
          <h5>Easy Pick Up 😎</h5>
          <p>
            Order online, tinggal ambil aja. Fast, simple, anti ribet.
          </p>
        </div>
      </Col>
    </Row>
  </Container>
</section>


      {/* Popular Foods Section */}
      <section className="popular__foods">
        <Container>
          <Row>
            <Col lg="12" className="text-center mb-4">
              <h2 className="section__title">Popular Foods</h2>
            </Col>
            <Col lg="12" className="mb-5">
              <div className="food__filter d-flex align-items-center justify-content-center gap-4">
                <button
                  className={`filter-btn ${filter === "ALL" ? "active" : ""}`}
                  onClick={() => handleFilter("ALL")}
                >
                  All
                </button>
                <button
                  className={`filter-btn ${filter === "BURGER" ? "active" : ""}`}
                  onClick={() => handleFilter("BURGER")}
                >
                  🍔 Burger
                </button>
                <button
                  className={`filter-btn ${filter === "PIZZA" ? "active" : ""}`}
                  onClick={() => handleFilter("PIZZA")}
                >
                  🍕 Pizza
                </button>
                <button
                  className={`filter-btn ${filter === "BREAD" ? "active" : ""}`}
                  onClick={() => handleFilter("BREAD")}
                >
                  🍞 Bread
                </button>
              </div>
            </Col>

            <Col lg="12">
              <div className="products__grid">
                {filteredProducts.map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

     {/* Why Tasty Treat Section */}
<section className="why__tasty">
  <Container>
    <Row className="align-items-center">
      <Col lg="6" md="6" className="mb-4 mb-md-0">
        <img src={whyImg} alt="why-tasty" className="w-100" />
      </Col>

      <Col lg="6" md="6">
        <div className="why__tasty-content">
          <h2 className="section__title">
            Kenapa sih harus <span>Tasty Treat?</span>
          </h2>
          <p className="section__desc">
            Di sini nggak cuma soal makan, tapi soal pengalaman! ✨  
            Makan enak, harga ramah, bikin mood langsung naik.  
            Jadi bukan cuma perut yang kenyang, hati juga senang. 💖
          </p>

          <ul className="tasty__features list-unstyled">
            <li className="d-flex mb-3">
              <i className="ri-checkbox-circle-line me-2 text-success"></i>
              <div>
                <h6 className="mb-1">Makanan fresh & selalu nge-hits</h6>
                <p className="mb-0">
                  Menu kita selalu update, bahan segar, dan rasanya bikin nagih
                  kayak lagi dengerin lagu favorit! 🎶
                </p>
              </div>
            </li>

            <li className="d-flex mb-3">
              <i className="ri-checkbox-circle-line me-2 text-success"></i>
              <div>
                <h6 className="mb-1">Support yang nggak ribet</h6>
                <p className="mb-0">
                  Ada masalah? Tenang aja, tim kita gercep bantuin biar kamu
                  tetap happy. 🚀
                </p>
              </div>
            </li>

            <li className="d-flex">
              <i className="ri-checkbox-circle-line me-2 text-success"></i>
              <div>
                <h6 className="mb-1">Pesan di mana aja, kapan aja</h6>
                <p className="mb-0">
                  Lagi mager di rumah atau sibuk di luar? Tinggal klik, pesanan
                  langsung meluncur. 🛵💨
                </p>
              </div>
            </li>
          </ul>
        </div>
      </Col>
    </Row>
  </Container>
</section>


      {/* Hot Pizza Section */}
      <section className="hot__pizza pt-5 pb-5">
        <Container>
          <Row>
            <Col lg="12" className="text-center mb-4">
              <h2 className="section__title">🔥 Hot Pizza</h2>
              <p className="section__desc">
                Our best-selling hot pizzas made fresh, cheesy, and full of flavor!
              </p>
            </Col>

            {products
              .filter((item) => item.category.toLowerCase() === "pizza")
              .slice(0, 4)
              .map((pizza) => (
                <Col
                  lg="3"
                  md="4"
                  sm="6"
                  xs="12"
                  key={pizza.id}
                  className="mb-4"
                >
                  <ProductCard item={pizza} />
                </Col>
              ))}
          </Row>
        </Container>
      </section>

      {/* Testimonial Section */}
      <section className="testimonial pt-5 pb-5">
        <Container>
          <Row className="align-items-center">
            {/* Kiri: Teks + Slider */}
            <Col lg="6" md="6">
              <div className="testimonial__content">
                <h5 className="section__subtitle">Testimonial</h5>
                <h2 className="section__title">
                  What our <span>customers</span> are saying
                </h2>
                <p className="section__desc">
                  Banyak yang udah coba dan pada bilang makanannya bukan cuma enak,
            tapi vibes-nya juga beda.  
            They love the taste, the service, and of course the experience! 🚀✨
                </p>

                <TestimonialSlider />
              </div>
            </Col>

            {/* Kanan: Gambar ilustrasi */}
            <Col lg="6" md="6" className="text-center">
              <img src={testimonialImg} alt="testimonial" className="w-100" />
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default Home;
