import React from "react";
import "./Home.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";

function Home() {
  return (
    <>
      <Header />
      <div className="home">
        <div className="home-top">
          <h1>
            Your favourite stories, <br />
            All in one place.
          </h1>
          <p>
            Get yourself a novel that matches your vibe with unbeatable prices
            with minimum shipping fee.
          </p>
          <button>Shop now</button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Home;
