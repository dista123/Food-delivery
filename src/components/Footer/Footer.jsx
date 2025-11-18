import React from "react";
import { Container, Row, Col, ListGroup, ListGroupItem } from "reactstrap";
import logo from "../../assets/images/logo.png";
import "../../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="gy-5">
          {/* Logo & Deskripsi */}
          <Col lg="3" md="6" sm="12">
            <div className="footer__logo">
              <img src={logo} alt="logo" className="footer__logo-img" />
              <h5 className="brand-title">Tasty Treat</h5>
              <p className="brand-desc">
                Nongkrong online paling seru! Nikmati makanan favoritmu dengan satu klik 🍔✨
              </p>
            </div>
          </Col>

          {/* Jam Operasional */}
          <Col lg="3" md="6" sm="12">
            <h5 className="footer__title">🕒 Jam Operasional</h5>
            <ListGroup className="footer-list">
              <ListGroupItem className="border-0 ps-0 py-1">
                <strong>Minggu - Kamis:</strong> 08:00 - 22:00
              </ListGroupItem>
              <ListGroupItem className="border-0 ps-0 py-1">
                <strong>Jumat - Sabtu:</strong> Libur santai dulu 😎
              </ListGroupItem>
            </ListGroup>
          </Col>

          {/* Kontak */}
          <Col lg="3" md="6" sm="12">
            <h5 className="footer__title">📞 Hubungi Kami</h5>
            <ListGroup className="footer-list">
              <ListGroupItem className="border-0 ps-0 py-1">
                <i className="ri-map-pin-line me-2"></i> Jl. Merdeka No.123, Jakarta
              </ListGroupItem>
              <ListGroupItem className="border-0 ps-0 py-1">
                <i className="ri-phone-line me-2"></i> 0812-3456-7890
              </ListGroupItem>
              <ListGroupItem className="border-0 ps-0 py-1">
                <i className="ri-mail-line me-2"></i> hello@tastytreat.com
              </ListGroupItem>
            </ListGroup>
          </Col>

          {/* Newsletter */}
          <Col lg="3" md="6" sm="12">
            <h5 className="footer__title">📬 Newsletter</h5>
            <p>Dapatkan info promo & menu baru langsung ke email kamu!</p>
            <div className="newsletter">
              <input type="email" placeholder="Masukkan email kamu..." />
              <button className="send-btn">
                <i className="ri-send-plane-fill"></i>
              </button>
            </div>
          </Col>
        </Row>

        <hr className="footer__divider" />

        <Row className="align-items-center text-center">
          <Col lg="6" md="6" sm="12">
            <p className="copyright">
              © {new Date().getFullYear()} <span>Tasty Treat</span> — dibuat dengan 💖 oleh <strong>lyrshraa</strong>
            </p>
          </Col>
          <Col lg="6" md="6" sm="12">
            <div className="social__links">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <i className="ri-instagram-line"></i>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer">
                <i className="ri-tiktok-line"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <i className="ri-linkedin-line"></i>
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <i className="ri-github-line"></i>
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
