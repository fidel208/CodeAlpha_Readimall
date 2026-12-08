import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <footer>
        <div className="footer">
          <div className="footer-top">
            <div className="subscribe">
              <div className="subscribe-words">
                <h1>Subscribe</h1>
                <p>
                  Get the latest news, offers and deals delivered to your inbox.
                </p>
              </div>
              <form className="sub-span">
                <input
                  type="email"
                  name="sub-email"
                  id="sub-email"
                  placeholder="your@emailcom"
                />
                <button type="submit">Subscribe</button>
              </form>
            </div>
            <div className="links">
              <div className="link-1">
                <h2>Readimall</h2>
                <p>Your next chapter begins here.</p>
                <div className="link-icons">
                  <Link>
                    <i className="fa-brands fa-whatsapp"></i>
                  </Link>
                  <Link>
                    <i className="fa-brands fa-instagram"></i>
                  </Link>
                  <Link>
                    <i className="fa-solid fa-phone"></i>
                  </Link>
                </div>
              </div>
              <div className="link-div">
                <h3>Shop</h3>
                <ul>
                  <li>
                    <Link>All categories</Link>
                  </li>
                  <li>
                    <Link>New arrrivals</Link>
                  </li>
                  <li>
                    <Link>Deals</Link>
                  </li>
                </ul>
              </div>
              <div className="link-div">
                <h3>Company</h3>
                <ul>
                  <li>
                    <Link>Home</Link>
                  </li>
                  <li>
                    <Link>About</Link>
                  </li>
                </ul>
              </div>
              <div className="link-div">
                <h3>Support</h3>
                <ul>
                  <li>
                    <Link>Orders</Link>
                  </li>
                  <li>
                    <Link>Contact us</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              &copy; {new Date().getFullYear()}. Readimall. All rights reserved
            </p>
            <div className="policies">
              <Link>Privacy policy</Link>
              <Link>Terms of service</Link>
              <Link>Cookie policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
