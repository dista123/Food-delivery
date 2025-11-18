import React from "react";
import { Container, Row, Col } from "reactstrap";
import Helmet from "../components/Helmet/Helmet";
import "../styles/contact.css";
import CommonSection from "../components/UI/common-section/CommonSection";

const Contact = () => {
  return (
    <Helmet title="Contact">
      <CommonSection title="Contact" />

      <section className="contact py-5">
        <Container>
          <Row className="align-items-start gy-5">
            {/* Info Kontak */}
            <Col lg="6" md="6">
              <h2 className="contact__title mb-4">Yuk, Keep in Touch ✨</h2>
              <p className="contact__desc mb-4">
                Ada pertanyaan? Mau pesan menu spesial? Atau sekadar mau say hi?
                Langsung aja hubungi kita lewat info di bawah. Kita siap bales
                secepatnya 🚀
              </p>

              <ul className="contact__info list-unstyled mb-4">
                <li>
                  <i className="ri-map-pin-2-line"></i>{" "}
                  <span>
                    <strong>Alamat:</strong> Jl. Sudirman No. 123, Jakarta
                  </span>
                </li>
                <li>
                  <i className="ri-phone-line"></i>{" "}
                  <span>
                    <strong>Telepon:</strong> +62 812-3456-7890
                  </span>
                </li>
                <li>
                  <i className="ri-mail-line"></i>{" "}
                  <span>
                    <strong>Email:</strong> tasty.treat@example.com
                  </span>
                </li>
                <li>
                  <i className="ri-time-line"></i>{" "}
                  <span>
                    <strong>Jam Buka:</strong> Minggu - Kamis, 10:00 - 22:00
                  </span>
                </li>
              </ul>

              <div className="social__links d-flex align-items-center">
                <span className="me-3 fw-semibold">Follow kita 👉</span>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon"
                >
                  <i className="ri-instagram-line"></i>
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon"
                >
                  <i className="ri-tiktok-line"></i>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon"
                >
                  <i className="ri-facebook-circle-line"></i>
                </a>
              </div>
            </Col>

            {/* Google Maps */}
            <Col lg="6" md="6">
              <h2 className="contact__title mb-4">Cek Lokasi Kita 📍</h2>
              <div className="map__container rounded-3 overflow-hidden shadow-sm">
                <iframe
                  title="restaurant-map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.123456789!2d106.816666!3d-6.200000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDknMDAuMCJF!5e0!3m2!1sid!2sid!4v1670000000000!5m2!1sid!2sid"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </Col>
          </Row>
        </Container>

        {/* Tombol WhatsApp Floating */}
        <a
          href="https://wa.me/6285785920916?text=Halo%20TastyTreat%20saya%20mau%20pesan%20nih!"
          className="whatsapp-float"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="ri-whatsapp-line"></i>
        </a>
      </section>
    </Helmet>
  );
};

export default Contact;
