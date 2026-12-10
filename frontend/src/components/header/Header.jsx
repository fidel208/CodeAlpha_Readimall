import React, { useState } from "react";
import "./Header.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const CATEGORIES = [
  "All",
  "Fiction",
  "Sci-Fi & Fantasy",
  "Mystery & Thriller",
  "Romance",
  "Classics",
  "Historical Fiction",
  "Young Adult",
];

function Header() {
  const { user } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [catOpen, setCatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/shop");
    }
    setMobileMenuOpen(false);
  };

  const handleCategorySelect = (cat) => {
    setCatOpen(false);
    setMobileMenuOpen(false);
    if (cat === "All") {
      navigate("/shop");
    } else {
      navigate(`/shop?category=${encodeURIComponent(cat)}`);
    }
  };

  const firstName = user?.name ? user.name.split(" ")[0] : "Account";

  return (
    <header>
      <div className="header">
        <div className="header-top">
          <div className="header-top-left">
            <button
              id="menu-btn"
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              <span className="material-symbols-outlined">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
            <Link to="/" className="brand-link">
              <h1>
                Readi<span>mall</span>
              </h1>
            </Link>
          </div>

          <form className="search" onSubmit={handleSearch}>
            <input
              type="search"
              name="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for novels, authors, or genres"
            />
            <button type="submit" aria-label="Search">
              <span className="material-symbols-outlined">search</span>
            </button>
          </form>

          <div className="header-top-buttons">
            <Link to="/cart" className="header-action-link">
              <span className="material-symbols-outlined">shopping_cart</span>
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
              <p>Cart</p>
            </Link>
            <Link to="/account" className="header-action-link">
              <span className="material-symbols-outlined">
                {user ? "account_circle" : "person"}
              </span>
              <p>{firstName}</p>
            </Link>
          </div>
        </div>

        <div className="header-bottom">
          <div className="category-dropdown-wrap">
            <button
              type="button"
              className="categories-btn"
              onClick={() => setCatOpen((prev) => !prev)}
            >
              <span className="material-symbols-outlined">category</span>
              <span>All categories</span>
              <span className="material-symbols-outlined">
                {catOpen ? "expand_less" : "expand_more"}
              </span>
            </button>

            {catOpen && (
              <div className="category-menu">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategorySelect(cat)}
                  >
                    <span className="material-symbols-outlined">menu_book</span>
                    <span>{cat === "All" ? "All Novels" : cat}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/deals">Deals</NavLink>
            <NavLink to="/orders">Orders</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
          </nav>

          <form className="phone-search" onSubmit={handleSearch}>
            <input
              type="search"
              name="phone-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search novels"
            />
            <button type="submit" aria-label="Search">
              <span className="material-symbols-outlined">search</span>
            </button>
          </form>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <NavLink to="/" onClick={() => setMobileMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/about" onClick={() => setMobileMenuOpen(false)}>
              About
            </NavLink>
            <NavLink to="/shop" onClick={() => setMobileMenuOpen(false)}>
              Shop
            </NavLink>
            <NavLink to="/deals" onClick={() => setMobileMenuOpen(false)}>
              Deals
            </NavLink>
            <NavLink to="/orders" onClick={() => setMobileMenuOpen(false)}>
              Orders
            </NavLink>
            <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </NavLink>
            <NavLink to="/admin" onClick={() => setMobileMenuOpen(false)}>
              Admin
            </NavLink>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
