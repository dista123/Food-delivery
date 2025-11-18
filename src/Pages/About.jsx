import React, { useState } from "react";
import "../styles/about.css";

import heroImage from "../assets/images/pizza_delivery.jpeg";
import reviewImg1 from "../assets/images/pija.jpeg";
import reviewImg3 from "../assets/images/Food.jpeg";
import reviewImg2 from "../assets/images/roti_gembong.jpeg";

export default function About() {
  const averageRating = 4.9;
  const totalReviews = 1280;

  const ratings = [
    { stars: 5, percent: 85 },
    { stars: 4, percent: 10 },
    { stars: 3, percent: 3 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 1 },
  ];

  // ========================
  // Semua ulasan
  // ========================
  const reviews = [
    {
      name: "park jongseong",
      rating: 5,
      comment: "Pizza-nya masih hangat walau dikirim jauh. Sausnya nagih! 🔥",
      images: [reviewImg1],
      time: "2 hari lalu",
    },
    {
      name: "zhou yiran",
      rating: 4,
      comment: "Burger-nya tebal, tapi rotinya sedikit lembek. Tetap enak 🍔",
      images: [reviewImg3],
      time: "5 hari lalu",
    },
    {
      name: "ningning",
      rating: 5,
      comment: "Rotinya lembut banget! Perfect buat sarapan 😋",
      images: [reviewImg2],
      time: "1 minggu lalu",
    },
    {
      name: "karina",
      rating: 4,
      comment: "Packagingnya rapi dan bersih. Aromanya juga harum banget 🤍",
      images: [reviewImg1],
      time: "1 minggu lalu",
    },
    {
      name: "lee dohhyun",
      rating: 5,
      comment: "Suka banget sama pizzanya! Cuma pengiriman agak telat dikit 🚗",
      images: [reviewImg3],
      time: "2 minggu lalu",
    },
    {
      name: "winter kim",
      rating: 5,
      comment: "Burger-nya juicy parah! Bakal repeat order lagi 😍🔥",
      images: [reviewImg2],
      time: "2 minggu lalu",
    },
    {
      name: "jay enhypen",
      rating: 5,
      comment: "Pizza-nya wangi banget, toppingnya banyak! 🤌✨",
      images: [reviewImg1],
      time: "3 minggu lalu",
    },
    {
      name: "riize wonbin",
      rating: 4,
      comment: "Masih hangat, tapi kurirnya kurang ramah. Lumayan oke lah 👍",
      images: [reviewImg3],
      time: "3 minggu lalu",
    },
    {
      name: "giselle",
      rating: 5,
      comment: "Cheese pizzanya juara banget! Lumer di mulut 🧀❤️",
      images: [reviewImg2],
      time: "4 minggu lalu",
    },
    {
      name: "sungchan",
      rating: 5,
      comment:
        "Porsi besar, harga worth it. Pengalaman pertama yang memuaskan! 😍",
      images: [reviewImg1],
      time: "1 bulan lalu",
    },
  ];

  const customerPhotos = [];

  // ========================
  // STATE: tampil 3 ulasan dulu
  // ========================
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="about">
      {/* HERO */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="overlay" />
        <div className="hero-content">
          <h3>🚗 HANGAT SAMPAI TUJUAN</h3>
          <h1>Kenikmatan yang Datang ke Rumahmu 💖</h1>
          <p>
            <b>Tasty Treat</b> siap mengantarkan pizza, burger, dan roti hangat
            langsung ke rumahmu. Cepat, aman, dan selalu lezat 🍕✨
          </p>
        </div>
      </section>

      {/* INFO TOKO */}
      <section className="info">
        <h2>
          Tentang <span>Tasty Treat</span>
        </h2>
        <p className="info-desc">
          Sejak 2020, Tasty Treat telah melayani ribuan pelanggan dengan
          pengiriman cepat, aman, dan rasa yang konsisten.
        </p>

        <div className="info-grid">
          <div>
            <h3>🕒 Jam Operasional</h3>
            <p>Setiap Hari • 09.00 - 22.00</p>
          </div>
          <div>
            <h3>📍 Area Pengiriman</h3>
            <p>Seluruh Kota & Sekitarnya</p>
          </div>
          <div>
            <h3>☎️ Kontak Kami</h3>
            <p>+62 812-3456-7890</p>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="why">
        <h2>
          Kenapa Pilih <span>Tasty Treat?</span>
        </h2>

        <div className="why-grid">
          <div className="card">
            <div className="emoji">🍕</div>
            <h3>Selalu Hangat</h3>
            <p>Pengiriman cepat dengan box termal yang menjaga suhu.</p>
          </div>
          <div className="card">
            <div className="emoji">🍔</div>
            <h3>Rasa Premium</h3>
            <p>Bahan segar dan racikan chef untuk rasa yang konsisten.</p>
          </div>
          <div className="card">
            <div className="emoji">🥐</div>
            <h3>Dibuat Fresh</h3>
            <p>Adonan baru dibuat setiap pagi untuk kualitas terbaik.</p>
          </div>
        </div>
      </section>

      {/* RATINGS */}
      <section className="ratings">
        <h2>Rating Pelanggan ⭐</h2>

        <div className="rating-summary">
          <div className="average">
            <h3>
              {averageRating} <span>/ 5</span>
            </h3>
            <div className="stars">{"⭐".repeat(Math.round(averageRating))}</div>
            <p>Berdasarkan {totalReviews.toLocaleString()} ulasan</p>
          </div>

          <div className="rating-bars">
            {ratings.map((r) => (
              <div className="bar" key={r.stars}>
                <span>{r.stars} ⭐</span>
                <div className="progress">
                  <div style={{ width: `${r.percent}%` }}></div>
                </div>
                <span>{r.percent}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* REVIEWS */}
        <div className="reviews">
          {(showAll ? reviews : reviews.slice(0, 3)).map((rev, i) => (
            <div className="review" key={i}>
              <div className="review-header">
                <div className="stars">{"⭐".repeat(rev.rating)}</div>
                <span>{rev.time}</span>
              </div>

              <p>{rev.comment}</p>

              <div className="review-images">
                {rev.images.map((img, j) => (
                  <img key={j} src={img} alt="review" />
                ))}
              </div>

              <p className="name">— {rev.name}</p>
            </div>
          ))}
        </div>

        <div className="more-btn">
          <button onClick={() => setShowAll(!showAll)}>
            {showAll ? "🔙 Sembunyikan" : "💬 Lihat Ulasan Lain"}
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery">
        <h2>📸 Pelanggan Bahagia</h2>
        <p>Pelanggan kami selalu puas menerima pesanan yang hangat sampai rumah ❤️</p>

        <div className="gallery-grid">
          {customerPhotos.length === 0 ? (
            <p className="no-photo">Belum ada foto yang tersedia.</p>
          ) : (
            customerPhotos.map((photo, i) => (
              <img key={i} src={photo} alt={`customer-${i}`} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
