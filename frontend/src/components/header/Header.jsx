import React from "react";
import "./Header.css";
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <>
      <header>
        <div className="header">
          <div className="header-top">
            <div className="header-top-left">
              <button id="menu-btn">
                <span className="material-symbols-outlined">menu</span>
              </button>
              <Link>
                <h1>
                  Readi<span>mall</span>
                </h1>
              </Link>
            </div>
            <form className="search">
              <input
                type="search"
                name="search"
                id="search"
                placeholder="Search for novels"
              />
              <button type="submit">
                <span className="material-symbols-outlined">search</span>
              </button>
            </form>
            <div className="header-top-buttons">
              <button>
                <span className="material-symbols-outlined">shopping_cart</span>
                <p>Cart</p>
              </button>
              <button>
                <span className="material-symbols-outlined">person</span>
                <p>Account</p>
              </button>
            </div>
          </div>
          <div className="header-bottom">
            <button>
              <span className="material-symbols-outlined">category</span>
              <p>All categories</p>
            </button>
            <nav>
              <NavLink to={"/"}>Home</NavLink>
              <NavLink to={"/about"}>About</NavLink>
              <NavLink to={"/shop"}>Shop</NavLink>
              <NavLink to={"/deals"}>Deals</NavLink>
              <NavLink to={"/orders"}>Orders</NavLink>
              <NavLink to={"/contact"}>Contact</NavLink>
            </nav>
            <form className="phone-search">
              <input
                type="search"
                name="search"
                id="search"
                placeholder="Search for novels"
              />
              <button type="submit">
                <span className="material-symbols-outlined">search</span>
              </button>
            </form>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
