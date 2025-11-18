import React from "react";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/common-section/CommonSection";
import { Container, Row, Col } from "reactstrap";
import { Link } from "react-router-dom";

import "../styles/login.css"; // style login

const Register = () => {
  const loginNameRef = useRef()
  const loginPasswordRef = useRef()

  const submitHandler = e=>{
    e.preventDefault()
  }
  return (
    <Helmet title="Login">
      {/* Bagian Judul */}
      <CommonSection title="Login" />

      {/* Bagian Form */}
      <section>
        <Container>
          <Row>
            <Col lg="6" md="6" sm="12" className="m-auto">
              <form className="auth__form">
                <h3 className="text-center mb-4">Welcome Back 👋</h3>

                <div className="form_group">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    required ref={signupNameRef}
                  />
                </div>

                <div className="form_group">
                  <input
                    type="password"
                    placeholder="Enter your password"
                    required ref={signupPasswordRef}
                  />
                </div>

                <button type="submit" className="auth__btn w-100">
                  Register
                </button>

                <p className="login__footer text-center mt-3">
                  Already have an account?{" "}
                  <Link to="/register" className="register__link">
                    Login
                  </Link>
                </p>
              </form>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default Register;
