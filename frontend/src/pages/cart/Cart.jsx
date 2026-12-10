import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Cart.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { apiRequest } from "../../api/client";

function Cart() {
  const {
    items,
    subtotal,
    shippingFee,
    total,
    updateQuantity,
    removeFromCart,
    refreshCart,
  } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [shippingName, setShippingName] = useState("");
  const [shippingEmail, setShippingEmail] = useState("");
  const [shippingPhone, setShippingPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingCity, setShippingCity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Card");
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (user) {
      setShippingName((prev) => prev || user.name || "");
      setShippingEmail((prev) => prev || user.email || "");
    }
  }, [user]);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!user) {
      showToast("Please sign in to place your order", "info");
      navigate("/account?redirect=/cart");
      return;
    }

    setPlacing(true);
    try {
      const data = await apiRequest("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          shippingName,
          shippingEmail,
          shippingPhone,
          shippingAddress,
          shippingCity,
          paymentMethod,
        }),
      });
      await refreshCart();
      showToast(`Order ${data.order.orderNumber} confirmed`, "success");
      navigate("/orders");
    } catch (err) {
      showToast(err.message || "Could not place order", "error");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <>
      <Header />
      <main className="cart-page container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <p>
            {items.length === 0
              ? "Your reading bag is currently empty."
              : "Review your selected novels and proceed to checkout."}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <span className="material-symbols-outlined">shopping_bag</span>
            <h3>No novels in your cart</h3>
            <p>Browse our collection and add your next favorite story.</p>
            <Link to="/shop" className="btn-primary">
              <span className="material-symbols-outlined">storefront</span>
              <span>Browse novels</span>
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-list">
              {items.map((item) => (
                <div key={item.novelId} className="cart-item-card">
                  <img
                    src={item.novel?.coverImage}
                    alt={item.novel?.title}
                    className="cart-item-cover"
                  />
                  <div className="cart-item-info">
                    <span className="cart-item-cat">{item.novel?.category}</span>
                    <h3>{item.novel?.title}</h3>
                    <p className="cart-item-author">{item.novel?.author}</p>
                    <p className="cart-item-unit">
                      ${item.novel?.price.toFixed(2)} each
                    </p>
                  </div>

                  <div className="cart-item-controls">
                    <div className="qty-picker">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.novelId, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        <span className="material-symbols-outlined">remove</span>
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.novelId, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>

                    <div className="cart-item-total">
                      ${((item.novel?.price || 0) * item.quantity).toFixed(2)}
                    </div>

                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => removeFromCart(item.novelId)}
                      aria-label="Remove item"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="checkout-panel">
              <h2>Order Summary</h2>
              <div className="summary-rows">
                <div>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div>
                  <span>Shipping</span>
                  <span>
                    {shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                {subtotal < 35 && (
                  <p className="free-ship-note">
                    Add ${(35 - subtotal).toFixed(2)} more for free shipping.
                  </p>
                )}
                <div className="summary-total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <form className="checkout-form" onSubmit={handleCheckout}>
                <h3>Shipping Details</h3>

                <label>
                  <span>Full Name</span>
                  <input
                    type="text"
                    value={shippingName}
                    onChange={(e) => setShippingName(e.target.value)}
                    required
                    placeholder="Jane Doe"
                  />
                </label>

                <label>
                  <span>Email Address</span>
                  <input
                    type="email"
                    value={shippingEmail}
                    onChange={(e) => setShippingEmail(e.target.value)}
                    required
                    placeholder="jane@example.com"
                  />
                </label>

                <label>
                  <span>Phone Number</span>
                  <input
                    type="tel"
                    value={shippingPhone}
                    onChange={(e) => setShippingPhone(e.target.value)}
                    required
                    placeholder="+1 555 234 5678"
                  />
                </label>

                <label>
                  <span>Street Address</span>
                  <input
                    type="text"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    required
                    placeholder="123 Bookworm Lane"
                  />
                </label>

                <label>
                  <span>City</span>
                  <input
                    type="text"
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    required
                    placeholder="Nairobi"
                  />
                </label>

                <label>
                  <span>Payment Method</span>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="Card">Debit / Credit Card</option>
                    <option value="M-Pesa">Mobile Money</option>
                    <option value="Cash on Delivery">Cash on Delivery</option>
                  </select>
                </label>

                <button
                  type="submit"
                  className="btn-primary checkout-submit"
                  disabled={placing}
                >
                  <span className="material-symbols-outlined">lock</span>
                  <span>
                    {placing
                      ? "Placing Order..."
                      : user
                      ? "Place Order"
                      : "Sign in to Checkout"}
                  </span>
                </button>
              </form>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default Cart;
