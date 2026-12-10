import React from "react";
import { Link } from "react-router-dom";
import "./About.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";

function About() {
  return (
    <>
      <Header />
      <main className="about-page container">
        <section className="about-hero">
          <div className="about-text">
            <span className="about-kicker">Our Story</span>
            <h1>A Single Bookstore Dedicated to Novels</h1>
            <p>
              Readimall was built for readers who believe great fiction belongs
              within easy reach. Rather than overwhelming you with cluttered
              catalogs, we focus exclusively on unforgettable novels across
              contemporary fiction, mystery, sci-fi, romance, and timeless
              classics.
            </p>
            <div className="about-cta">
              <Link to="/shop" className="btn-primary">
                <span className="material-symbols-outlined">auto_stories</span>
                <span>Explore our novels</span>
              </Link>
              <Link to="/contact" className="btn-outline">
                <span className="material-symbols-outlined">mail</span>
                <span>Get in touch</span>
              </Link>
            </div>
          </div>
          <div className="about-image">
            <img src="/novels.jpeg" alt="Readimall novel shelves" />
          </div>
        </section>

        <section className="about-values">
          <div className="value-card">
            <span className="material-symbols-outlined">menu_book</span>
            <h3>Handpicked Fiction</h3>
            <p>
              Every novel in our store is selected for compelling characters,
              memorable prose, and lasting impact.
            </p>
          </div>
          <div className="value-card">
            <span className="material-symbols-outlined">payments</span>
            <h3>Fair Reader Pricing</h3>
            <p>
              Competitive everyday prices paired with weekly deals and free
              shipping on orders over $35.
            </p>
          </div>
          <div className="value-card">
            <span className="material-symbols-outlined">local_shipping</span>
            <h3>Careful Packaging</h3>
            <p>
              Your novels arrive crisp and protected, ready for your nightstand
              or bookshelf.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default About;
