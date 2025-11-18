import React from "react";
import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";
import AppRoutes from "../../routes/Routers"; // ⬅️ ubah nama agar tidak bentrok
import Carts from "../UI/cart/Carts.jsx";
import { useSelector } from "react-redux";

const Layout = () => {
  const showCart = useSelector((state) => state.cartUi.cartIsVisible);

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Header tetap di atas */}
      <Header />

      {/* Jika cart aktif, tampilkan overlay */}
      {showCart && <Carts />}

      {/* Konten utama */}
      <main className="flex-grow-1">
        <AppRoutes />
      </main>

      {/* Footer selalu di bawah */}
      <Footer />
    </div>
  );
};

export default Layout;
