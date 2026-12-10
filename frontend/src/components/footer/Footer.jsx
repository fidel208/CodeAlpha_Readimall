import React, { useState } from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { apiRequest } from "../../api/client";
import { useToast } from "../../context/ToastContext";

function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const data = await apiRequest("/api/newsletter", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      showToast(data.message || "Subscribed successfully", "success");
      setEmail("");
    } catch (err) {
      showToast(err.message || "Subscription failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer>
      <div className="footer">
        <div className="footer-top">
          <div className="subscribe">
            <div className="subscribe-words">
              <h1>Subscribe to Readimall</h1>
              <p>
                Get the latest novel releases, curated reading lists, and
                exclusive deals delivered to your inbox.
              </p>
            </div>
            <form className="sub-span" onSubmit={handleSubscribe}>
              <input
                type="email"
                name="sub-email"
                id="sub-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
              <button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : "Subscribe"}
              </button>
            </form>
          </div>

          <div className="links">
            <div className="link-1">
              <h2>Readimall</h2>
              <p>Your next chapter begins here.</p>
              <div className="link-icons">
                <a href="https://whatsapp.com" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <Link to="/contact" aria-label="Contact Phone">
                  <i className="fa-solid fa-phone"></i>
                </Link>
              </div>
            </div>

            <div className="link-div">
              <h3>Shop</h3>
              <ul>
                <li>
                  <Link to="/shop">All novels</Link>
                </li>
                <li>
                  <Link to="/shop?sort=newest">New arrivals</Link>
                </li>
                <li>
                  <Link to="/deals">Deals</Link>
                </li>
              </ul>
            </div>

            <div className="link-div">
              <h3>Company</h3>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/account">Account</Link>
                </li>
              </ul>
            </div>

            <div className="link-div">
              <h3>Support</h3>
              <ul>
                <li>
                  <Link to="/orders">Orders</Link>
                </li>
                <li>
                  <Link to="/cart">Shopping Cart</Link>
                </li>
                <li>
                  <Link to="/contact">Contact us</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Readimall. All rights reserved.</p>
          <div className="policies">
            <Link to="/about">Privacy policy</Link>
            <Link to="/about">Terms of service</Link>
            <Link to="/contact">Help center</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
