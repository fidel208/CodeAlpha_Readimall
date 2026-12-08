import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";

function NotFound() {
  return (
    <>
      <Header />
      <div className="not-found">
        <h1>Error 404</h1>
        <p>Page not found</p>
        <Link to={"/"}>
          <button>Go home</button>
        </Link>
      </div>
      <Footer />
    </>
  );
}

export default NotFound;
