import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import NovelCard from "../../components/novel/NovelCard";
import NovelModal from "../../components/novel/NovelModal";
import { apiRequest } from "../../api/client";

const GENRE_CARDS = [
  { name: "Fiction", icon: "auto_stories" },
  { name: "Sci-Fi & Fantasy", icon: "rocket_launch" },
  { name: "Mystery & Thriller", icon: "search" },
  { name: "Romance", icon: "favorite" },
  { name: "Classics", icon: "history_edu" },
  { name: "Historical Fiction", icon: "account_balance" },
  { name: "Young Adult", icon: "school" },
];

function Home() {
  const [featured, setFeatured] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNovel, setSelectedNovel] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [featRes, dealsRes] = await Promise.all([
          apiRequest("/api/novels?featured=true"),
          apiRequest("/api/novels?deal=true"),
        ]);
        if (active) {
          setFeatured((featRes.novels || []).slice(0, 4));
          setDeals((dealsRes.novels || []).slice(0, 4));
        }
      } catch {
        if (active) {
          setFeatured([]);
          setDeals([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Header />
      <main className="home">
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="hero-pill">
                <span className="material-symbols-outlined">menu_book</span>
                Curated Novel Bookstore
              </span>
              <h1>
                Your favourite stories, <br />
                All in one place.
              </h1>
              <p>
                Discover handpicked novels across fiction, mystery, sci-fi, and
                timeless classics at unbeatable prices with fast doorstep
                delivery.
              </p>
              <div className="hero-actions">
                <Link to="/shop" className="btn-primary">
                  <span className="material-symbols-outlined">storefront</span>
                  <span>Shop novels</span>
                </Link>
                <Link to="/deals" className="btn-outline">
                  <span className="material-symbols-outlined">local_offer</span>
                  <span>View deals</span>
                </Link>
              </div>
              <div className="hero-stats">
                <div>
                  <strong>16+</strong>
                  <span>Curated Titles</span>
                </div>
                <div>
                  <strong>Free</strong>
                  <span>Shipping over $35</span>
                </div>
                <div>
                  <strong>4.8/5</strong>
                  <span>Reader Rating</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <img src="/novels.jpeg" alt="Readimall curated novels collection" />
            </div>
          </div>
        </section>

        <section className="home-section container">
          <div className="section-header">
            <div>
              <h2>Browse by Genre</h2>
              <p>Find your next read in the category you love most.</p>
            </div>
            <Link to="/shop" className="section-link">
              <span>All novels</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          <div className="genre-strip">
            {GENRE_CARDS.map((genre) => (
              <Link
                key={genre.name}
                to={`/shop?category=${encodeURIComponent(genre.name)}`}
                className="genre-tile"
              >
                <span className="material-symbols-outlined">{genre.icon}</span>
                <span>{genre.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-section container">
          <div className="section-header">
            <div>
              <h2>Featured Novels</h2>
              <p>Reader favorites and critically acclaimed page-turners.</p>
            </div>
            <Link to="/shop" className="section-link">
              <span>Explore catalog</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>

          {loading ? (
            <div className="loading-grid">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="skeleton-card" />
              ))}
            </div>
          ) : (
            <div className="novel-grid">
              {featured.map((novel) => (
                <NovelCard
                  key={novel.id}
                  novel={novel}
                  onSelect={setSelectedNovel}
                />
              ))}
            </div>
          )}
        </section>

        <section className="home-banner">
          <div className="container banner-inner">
            <div>
              <span className="banner-kicker">Limited-Time Savings</span>
              <h2>Save up to 29% on Bestselling Deals</h2>
              <p>
                Stock up your bookshelf with discounted modern classics and
                reader-favorite novels.
              </p>
            </div>
            <Link to="/deals" className="btn-primary">
              <span className="material-symbols-outlined">sell</span>
              <span>Shop all deals</span>
            </Link>
          </div>
        </section>

        <section className="home-section container">
          <div className="section-header">
            <div>
              <h2>Deals of the Week</h2>
              <p>Handpicked novels with special markdowns.</p>
            </div>
            <Link to="/deals" className="section-link">
              <span>See all deals</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>

          {!loading && (
            <div className="novel-grid">
              {deals.map((novel) => (
                <NovelCard
                  key={novel.id}
                  novel={novel}
                  onSelect={setSelectedNovel}
                />
              ))}
            </div>
          )}
        </section>

        <section className="home-section container">
          <div className="pillars-grid">
            <div className="pillar-card">
              <span className="material-symbols-outlined">local_shipping</span>
              <h3>Low-Cost Delivery</h3>
              <p>Flat $4.99 shipping on all orders, or free shipping above $35.</p>
            </div>
            <div className="pillar-card">
              <span className="material-symbols-outlined">verified_user</span>
              <h3>Secure Accounts</h3>
              <p>Sign in effortlessly with your email or Google account.</p>
            </div>
            <div className="pillar-card">
              <span className="material-symbols-outlined">auto_awesome</span>
              <h3>Curated Quality</h3>
              <p>Every novel is selected for gripping storytelling and value.</p>
            </div>
            <div className="pillar-card">
              <span className="material-symbols-outlined">support_agent</span>
              <h3>Dedicated Support</h3>
              <p>Questions about an order or recommendation? We are here to help.</p>
            </div>
          </div>
        </section>
      </main>

      <NovelModal
        novel={selectedNovel}
        onClose={() => setSelectedNovel(null)}
      />
      <Footer />
    </>
  );
}

export default Home;
