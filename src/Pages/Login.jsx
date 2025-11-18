import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import CommonSection from "../components/UI/common-section/CommonSection";
import "../styles/login.css";

const Login = () => {
  const loginEmailRef = useRef();
  const loginPasswordRef = useRef();
  const registerNameRef = useRef();
  const registerEmailRef = useRef();
  const registerPasswordRef = useRef();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);

  const submitHandler = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(isLoginMode ? "Sedang memproses login... ⏳" : "Sedang mendaftar... ⏳");

    setTimeout(() => {
      if (isLoginMode) {
        const enteredEmail = loginEmailRef.current.value;
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", enteredEmail);
        setMessage("Login berhasil! Selamat datang 😊");
        navigate("/account"); 
      } else {
        const newName = registerNameRef.current.value;
        const newEmail = registerEmailRef.current.value;
        alert(`Akun untuk ${newName} (${newEmail}) berhasil dibuat! Silakan login.`);
        setIsLoginMode(true);
        setMessage("Pendaftaran berhasil! Silakan login.");
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <>
      <CommonSection title={isLoginMode ? "Login" : "Register"} />
      <section className="login-section">
        <motion.form
          className="auth__form"
          onSubmit={submitHandler}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-center">{isLoginMode ? "Welcome Back 👋" : "Create Account 📝"}</h3>
          {message && <p className="message">{message}</p>}
          {isLoginMode ? (
            <>
              <div className="form__group">
                <input type="email" placeholder="Masukkan email" required ref={loginEmailRef} />
              </div>
              <div className="form__group">
                <input type="password" placeholder="Masukkan password" required ref={loginPasswordRef} />
              </div>
            </>
          ) : (
            <>
              <div className="form__group">
                <input type="text" placeholder="Nama Lengkap" required ref={registerNameRef} />
              </div>
              <div className="form__group">
                <input type="email" placeholder="Email" required ref={registerEmailRef} />
              </div>
              <div className="form__group">
                <input type="password" placeholder="Password" required ref={registerPasswordRef} />
              </div>
            </>
          )}
          <button type="submit" className="auth__btn" disabled={loading}>
            {loading ? "Loading..." : isLoginMode ? "Login" : "Register"}
          </button>
          <div className="auth-footer">
            <p>
              {isLoginMode ? "Belum punya akun?" : "Sudah punya akun?"}
              <span className="toggle-auth-mode" onClick={() => setIsLoginMode(!isLoginMode)}>
                {isLoginMode ? " Register di sini" : " Login di sini"}
              </span>
            </p>
          </div>
        </motion.form>
      </section>
    </>
  );
};

export default Login;